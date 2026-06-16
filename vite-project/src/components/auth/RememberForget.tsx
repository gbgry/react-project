export default function RememberForgot() {
  return (
    <div className="flex items-center justify-between">
      <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer select-none">
        <input
          type="checkbox"
          className="w-3.5 h-3.5 accent-gray-900 cursor-pointer"
        />
        Remember me
      </label>
      <a
        href="#"
        className="text-xs text-gray-500 hover:text-gray-900 transition-colors"
      >
        Forgot password?
      </a>
    </div>
  );
}
