import { Button, Image, Table } from "antd"
import type { ColumnsType } from "antd/es/table"
import React, { useEffect, useState } from "react"
import axiosInstance from "../utils/axiosInstance"
import ButtonSearch from "./ButtonSearch"

interface UserData {
  name: string
  location: string
  email: string
  age: number
  phone: string
  cell: string
  picture: string[]
}

const columns: ColumnsType<UserData> = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Age",
    dataIndex: "age",
    key: "age",
  },
  {
    title: "Address",
    dataIndex: "location",
    key: "location",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Phone 1",
    dataIndex: "cell",
    key: "cell",
  },
  {
    title: "Phone 2",
    dataIndex: "phone",
    key: "phone",
  },
  {
    title: "Image",
    dataIndex: "picture",
    key: "picture",
    render: (picture: string[]) => (
      <Image
        width={100}
        height={100}
        src={picture[0]}
        alt="user"
        preview={false}
      />
    ),
  },
]

const TableView: React.FC = () => {
  const [data, setData] = useState<UserData[]>([])
  const [searchText, setSearchText] = useState<string>("")
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [loading, setLoading] = useState<boolean>(false)
  const resultsPerPage = 5

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await axiosInstance.get<UserData[]>(
          "/manipulate-api",
          {
            params: {
              results: resultsPerPage,
              page: currentPage,
            },
          }
        )
        const formattedData = response.data.map(
          (user: UserData, index: number) => ({
            key: index.toString(),
            name: user.name,
            location: user.location,
            email: user.email,
            age: user.age,
            phone: user.phone,
            cell: user.cell,
            picture: user.picture,
          })
        )
        setData(formattedData)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [currentPage])

  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  )

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  return (
    <div style={{ padding: 24 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          gap: 10,
          marginBottom: 16,
        }}
      >
        <ButtonSearch setSearchText={setSearchText} />
        <Button
          type="default"
          size="large"
          style={{
            alignSelf: "flex-end",
          }}
        >
          + New Data
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={filteredData}
        pagination={{
          current: currentPage,
          pageSize: resultsPerPage,
          total: 50,
          onChange: handlePageChange,
        }}
        loading={loading}
        rowKey="key"
      />
    </div>
  )
}

export default TableView
