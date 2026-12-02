import { Component } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import Button from "../ui/Button";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, errorInfo) {
    // Replace this with an error-reporting service if one is added later.
    console.error("JobSprint application error:", error, errorInfo);
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] items-center justify-center p-6">
          <div className="max-w-md text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950">
              <AlertCircle size={28} />
            </div>

            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Something went wrong
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              This section could not be displayed. Try again or refresh the page.
            </p>

            {import.meta.env.DEV && this.state.error && (
              <pre className="mt-4 overflow-auto rounded-lg bg-slate-100 p-3 text-left text-xs text-red-700 dark:bg-slate-800 dark:text-red-300">
                {this.state.error.message}
              </pre>
            )}

            <div className="mt-5 flex justify-center gap-2">
              <Button onClick={this.handleRetry}>
                <RefreshCw size={16} />
                Try again
              </Button>

              <Button variant="outline" onClick={() => window.location.reload()}>
                Refresh page
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}