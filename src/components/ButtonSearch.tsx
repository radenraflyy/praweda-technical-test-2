import { Input, Typography } from "antd"

const { Search } = Input
interface ButtonSearchProps {
  setSearchText: (value: string) => void
}

const ButtonSearch = ({ setSearchText }: ButtonSearchProps) => {
  const onSearch = (value: string) => setSearchText(value)
  return (
    <div
      style={{
        display: "flex",
        alignItems: "self-start",
        gap: 5,
        flexDirection: "column",
      }}
    >
      <Typography.Text strong style={{ marginRight: 8, fontSize: 18 }}>
        List
      </Typography.Text>
      <Search
        placeholder="input search text"
        allowClear
        size="large"
        onSearch={onSearch}
        style={{ width: 350 }}
      />
    </div>
  )
}

export default ButtonSearch
