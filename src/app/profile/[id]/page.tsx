"use Client";

export default function UserProfile({params}: any) {
  const { id } = params;
    return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <div className="text-center space-y-4">
            <h1 className="text-4xl sm:text-6xl font-bold">User Profile: <span className="p-2 rounded-xl bg-teal-300 border-2 border-dashed ">{params.id}</span></h1>
            <p className="text-lg sm:text-xl text-gray-600">
                This is a placeholder for the User Profile Page.
            </p>
        </div>
    </div>
  )
}