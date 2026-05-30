import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-6">
      <div className="w-full max-w-md bg-surface-container border border-outline-variant rounded p-10">
        <div className="text-center mb-8">
          <h1 className="text-headline-md text-primary">PriceIQ</h1>
          <p className="text-label-caps text-on-surface-variant mt-2 tracking-widest">
            CARS24 INTELLIGENCE
          </p>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-headline-sm">Sign In</h2>
          <p className="text-body-sm text-on-surface-variant mt-1">
            Enter your credentials to access the terminal.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-label-caps text-on-surface-variant block mb-2">
              CORPORATE EMAIL
            </label>
            <div className="flex items-center gap-3 bg-surface-container-low border border-outline-variant rounded px-3 py-2 focus-within:border-primary transition-colors">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                alternate_email
              </span>
              <input
                type="email"
                className="bg-transparent border-none focus:ring-0 focus:outline-none w-full text-body-sm placeholder:text-on-surface-variant"
                placeholder="name@cars24.com"
                defaultValue="vikram@cars24.com"
              />
            </div>
          </div>

          <Link
            href="/dashboard"
            className="block text-center bg-primary text-on-primary font-semibold rounded py-3 hover:bg-primary-container transition-colors"
          >
            Continue with Email
          </Link>

          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px bg-outline-variant" />
            <span className="text-label-caps text-on-surface-variant">OR</span>
            <div className="flex-1 h-px bg-outline-variant" />
          </div>

          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-3 bg-surface-container-low border border-outline-variant rounded py-2.5 hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">google</span>
            <span className="text-body-sm">Google</span>
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-3 bg-surface-container-low border border-outline-variant rounded py-2.5 hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">window</span>
            <span className="text-body-sm">Microsoft</span>
          </Link>
        </div>

        <div className="flex justify-center gap-4 mt-8 text-label-caps text-on-surface-variant">
          <a href="#">Privacy Policy</a>
          <span>·</span>
          <a href="#">Contact Support</a>
        </div>
        <p className="text-center text-[10px] text-on-surface-variant uppercase tracking-widest mt-4">
          Secure Terminal · v4.12.0
        </p>
      </div>
    </div>
  );
}
