import React, { Component, ReactNode } from "react";
import { Box, Typography, Button, Paper } from "@/common/mui";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class EditorErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("编辑器错误:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Paper sx={{ p: 3, m: 2, textAlign: "center" }}>
          <Typography
            variant="h6"
            color="error"
            gutterBottom>
            编辑器遇到错误
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2 }}>
            {this.state.error?.message || "未知错误"}
          </Typography>
          <Button
            variant="contained"
            onClick={() => this.setState({ hasError: false, error: undefined })}>
            重新加载编辑器
          </Button>
        </Paper>
      );
    }

    return this.props.children;
  }
}
