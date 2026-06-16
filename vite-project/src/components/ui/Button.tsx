
interface ButtonProps {
  loading: boolean;
  success: boolean;
}

export default function Button({
  loading,
  success,
}: ButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading || success}
      className={`w-full py-2 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
        success
          ? "bg-green-500 text-white"
          : "bg-gray-900 text-white hover:bg-gray-700 active:scale-[0.98]"
      } disabled:opacity-70`}
    >
      {loading ? (
        <>
          <svg
            className="w-4 h-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          Signing in…
        </>
      ) : success ? (
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
          Signed in!
        </>
      ) : (
        "Sign in →"
      )}
    </button>
  );
}
