"use client";

import { Spin } from "antd";

export default function ApiStatusBar() {
  return (
    <div className="api-status-bar" role="status" aria-label="Trạng thái API">
      <span className="api-status-indicator" aria-hidden="true" />
      <span>API đang hoạt động</span>
      <span className="api-status-endpoint">Supabase</span>
      <Spin size="small" />
    </div>
  );
}
