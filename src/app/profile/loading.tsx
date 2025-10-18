export default function ProfileLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <div className="mx-auto h-8 w-64 animate-pulse rounded bg-gray-200" />
          <div className="mx-auto mt-2 h-4 w-48 animate-pulse rounded bg-gray-200" />
        </div>

        <div className="rounded-lg bg-white p-8 shadow-md">
          <div className="mb-6 flex items-center justify-between">
            <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
            <div className="h-10 w-20 animate-pulse rounded bg-gray-200" />
          </div>

          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <div className="h-4 w-16 animate-pulse rounded bg-gray-200" />
              <div className="mt-1 h-6 w-full animate-pulse rounded bg-gray-200" />
            </div>

            <div className="border-b border-gray-200 pb-4">
              <div className="h-4 w-12 animate-pulse rounded bg-gray-200" />
              <div className="mt-1 h-6 w-full animate-pulse rounded bg-gray-200" />
            </div>

            <div className="border-b border-gray-200 pb-4">
              <div className="h-4 w-12 animate-pulse rounded bg-gray-200" />
              <div className="mt-1 h-6 w-full animate-pulse rounded bg-gray-200" />
            </div>

            <div className="pb-4">
              <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
              <div className="mt-1 h-6 w-full animate-pulse rounded bg-gray-200" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
