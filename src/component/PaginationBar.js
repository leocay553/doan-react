import React from "react";
import { Pagination } from "antd";

const PaginationBar = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <Pagination
        current={currentPage}
        total={totalPages * 10} // AntD chia mặc định theo pageSize = 10
        pageSize={10}
        showSizeChanger={false}
        onChange={(page) => onPageChange(page)}
        showQuickJumper
      />
    </div>
  );
};

export default PaginationBar;
