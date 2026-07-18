"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { ErrorState } from "@/components/leaderboard/error-state";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message?: string;
}

export class LeaderboardErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[LeaderboardErrorBoundary]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="leaderboard-bg flex min-h-screen items-center justify-center p-4">
          <div className="w-full max-w-md">
            <ErrorState
              message={this.state.message}
              onRetry={() => this.setState({ hasError: false, message: undefined })}
            />
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
