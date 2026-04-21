import { FaBolt, FaCheckCircle } from "react-icons/fa";

const AutoApply = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white">
            <FaBolt className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Auto Apply</h1>
            <p className="text-gray-600">Use this feature to quickly apply to matching jobs with one click.</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-4">
          <FaCheckCircle className="h-10 w-10 text-green-500" />
          <div>
            <p className="text-lg font-semibold text-gray-900">Ready to Auto Apply</p>
            <p className="text-gray-600">This page is a placeholder for your Auto Apply workflow. You can expand it with your form, resume selection, and matching logic.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Select saved resumes</p>
            <p className="text-lg font-semibold text-gray-900 mt-2">Choose resume profile</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Choose job preferences</p>
            <p className="text-lg font-semibold text-gray-900 mt-2">Location, role, salary</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoApply;
