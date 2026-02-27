import { Code, Database, Server, Globe, Lock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ApiPage() {
  const apiEndpoints = [
    {
      method: "GET",
      path: "/api/users",
      description: "Retrieve all users",
      icon: Database,
    },
    {
      method: "GET",
      path: "/api/users/:id",
      description: "Retrieve a specific user",
      icon: Database,
    },
    {
      method: "POST",
      path: "/api/users",
      description: "Create a new user",
      icon: Server,
    },
    {
      method: "PUT",
      path: "/api/users/:id",
      description: "Update an existing user",
      icon: Server,
    },
    {
      method: "DELETE",
      path: "/api/users/:id",
      description: "Delete a user",
      icon: Server,
    },
  ];

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "bg-blue-500";
      case "POST":
        return "bg-green-500";
      case "PUT":
        return "bg-orange-500";
      case "DELETE":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-orange-500 flex items-center gap-3 mb-4">
          <Code size={40} />
          API Reference
        </h1>
        <p className="text-lg text-gray-700">
          Complete API documentation with endpoints, methods, and examples.
        </p>
      </div>

      {/* Authentication */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-black mb-4 flex items-center gap-2">
          <Lock size={24} className="text-orange-500" />
          Authentication
        </h2>
        <div className="bg-gray-50 p-6 rounded-xl">
          <p className="text-gray-700 mb-4">
            All API requests require authentication using Bearer tokens.
          </p>
          <div className="bg-black text-orange-400 p-4 rounded-lg font-mono text-sm">
            <p className="mb-2 text-gray-400"># Example Authorization Header</p>
            <p>Authorization: Bearer your-api-token</p>
          </div>
        </div>
      </section>

      {/* Endpoints */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-black mb-4 flex items-center gap-2">
          <Globe size={24} className="text-orange-500" />
          Endpoints
        </h2>
        <div className="space-y-4">
          {apiEndpoints.map((endpoint, index) => {
            const Icon = endpoint.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 p-6 rounded-xl hover:border-orange-500 transition"
              >
                <div className="flex items-center gap-4 mb-3">
                  <span
                    className={`${getMethodColor(endpoint.method)} text-white px-3 py-1 rounded-md font-bold text-sm`}
                  >
                    {endpoint.method}
                  </span>
                  <code className="text-lg font-mono text-gray-800">
                    {endpoint.path}
                  </code>
                </div>
                <p className="text-gray-600 flex items-center gap-2">
                  <Icon size={18} className="text-orange-500" />
                  {endpoint.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Response Format */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-black mb-4">Response Format</h2>
        <div className="bg-black text-orange-400 p-6 rounded-xl font-mono text-sm">
          <p className="text-gray-400 mb-2">// Success Response</p>
          <p>{'{'}</p>
          <p className="pl-4">{'"success": true,'}</p>
          <p className="pl-4">{'"data": { ... },'}</p>
          <p className="pl-4">{'"message": "Operation successful"'}</p>
          <p>{'}'}</p>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex gap-4">
        <Link 
          href="/docs/installation" 
          className="bg-gray-100 px-6 py-3 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
        >
          <ArrowRight size={18} className="rotate-180" />
          Previous: Installation
        </Link>
        <Link 
          href="/docs" 
          className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition flex items-center gap-2"
        >
          Back to Docs
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
