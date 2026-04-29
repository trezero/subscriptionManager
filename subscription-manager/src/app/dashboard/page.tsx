"use client";

import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { SubscriptionModal } from "@/components/subscription-modal";

async function fetchSubscriptions() {
  const res = await fetch("/api/subscriptions");
  if (!res.ok) {
    throw new Error("Failed to fetch subscriptions");
  }
  return res.json();
}

export default function DashboardPage() {
  const { data: subscriptions, isLoading, error } = useQuery({
    queryKey: ["subscriptions"],
    queryFn: fetchSubscriptions,
  });

  const activeSubscriptions = subscriptions?.filter(
    (sub: any) => sub.status === "active"
  )?.length || 0;
  const monthlyCost = activeSubscriptions
    ? subscriptions?.reduce((sum: number, sub: any) => sum + sub.price, 0) || 0
    : 0;
  const yearlyCost = monthlyCost * 12;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error loading subscriptions: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Subscription Manager</h1>
        <SubscriptionModal />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-2">Active Subscriptions</h2>
          <p className="text-4xl font-bold">{activeSubscriptions}</p>
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-2">Monthly Cost</h2>
          <p className="text-4xl font-bold">${monthlyCost.toFixed(2)}</p>
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-2">Yearly Cost</h2>
          <p className="text-4xl font-bold">${yearlyCost.toFixed(2)}</p>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Your Subscriptions</h2>
        <div className="border rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Billing Cycle</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {subscriptions?.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                    No subscriptions found. Add your first subscription!
                  </td>
                </tr>
              ) : (
                subscriptions?.map((sub: any) => (
                <tr key={sub.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{sub.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">${sub.price.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap capitalize">{sub.billingCycle}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      sub.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {sub.status}
                    </span>
                  </td>
                </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
