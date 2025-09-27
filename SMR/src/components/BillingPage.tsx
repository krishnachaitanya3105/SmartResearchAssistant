import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { CreditCard, Calendar, CheckCircle, AlertCircle, Plus } from 'lucide-react';
import { useBillingQuery, usePurchaseCreditsMutation } from '../lib/queries';
import { useAppStore } from '../lib/store';
import { Skeleton } from './ui/skeleton';

interface BillingPageProps {
  onBack: () => void;
}

const creditPackages = [
  { credits: 10, price: 999, popular: false },
  { credits: 25, price: 1999, popular: true, savings: '20%' },
  { credits: 50, price: 3499, popular: false, savings: '30%' },
  { credits: 100, price: 5999, popular: false, savings: '40%' }
];

export function BillingPage({ onBack }: BillingPageProps) {
  const { user, transactions } = useAppStore();
  const { data: billing, isLoading: billingLoading } = useBillingQuery();
  const purchaseCredits = usePurchaseCreditsMutation();
  const [selectedPackage, setSelectedPackage] = useState<typeof creditPackages[0] | null>(null);

  const handlePurchase = (pkg: typeof creditPackages[0]) => {
    setSelectedPackage(pkg);
    purchaseCredits.mutate({
      amount: pkg.price,
      credits: pkg.credits
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Button variant="outline" onClick={onBack}>
              ← Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Credits & Billing</h1>
              <p className="text-muted-foreground">Manage your credits and billing information</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Current Credits & Status */}
            <div className="lg:col-span-2 space-y-6">
              {/* Credits Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Current Credits
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      {user?.credits || 0}
                    </div>
                    <p className="text-muted-foreground">Credits remaining</p>
                    <div className="mt-4 text-sm text-muted-foreground">
                      Each report costs 1 credit
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Subscription Status */}
              {billingLoading ? (
                <Card>
                  <CardHeader>
                    <Skeleton className="h-6 w-48" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ) : billing?.subscription ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Subscription
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-semibold">{billing.subscription.plan} Plan</div>
                        <div className="text-sm text-muted-foreground">
                          Renews on {new Date(billing.subscription.currentPeriodEnd).toLocaleDateString()}
                        </div>
                      </div>
                      <Badge
                        variant={billing.subscription.status === 'active' ? 'default' : 'destructive'}
                      >
                        {billing.subscription.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>No Active Subscription</CardTitle>
                    <CardDescription>
                      You're currently on the pay-as-you-go plan. Purchase credits below or consider a subscription for better value.
                    </CardDescription>
                  </CardHeader>
                </Card>
              )}

              {/* Payment Methods */}
              {billing?.paymentMethods && billing.paymentMethods.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Methods</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {billing.paymentMethods.map((method) => (
                        <div key={method.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <CreditCard className="h-4 w-4" />
                            <span className="capitalize">{method.brand}</span>
                            <span>•••• {method.last4}</span>
                            {method.isDefault && (
                              <Badge variant="secondary" className="text-xs">Default</Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Transaction History */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  {transactions.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No transactions yet
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {transactions.slice(0, 5).map((transaction) => (
                        <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            {transaction.type === 'purchase' ? (
                              <Plus className="h-4 w-4 text-green-600" />
                            ) : (
                              <AlertCircle className="h-4 w-4 text-orange-600" />
                            )}
                            <div>
                              <div className="font-medium">{transaction.description}</div>
                              <div className="text-sm text-muted-foreground">
                                {new Date(transaction.date).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">
                              {transaction.type === 'purchase' ? '+' : '-'}{transaction.credits} credits
                            </div>
                            <div className="text-sm text-muted-foreground">
                              ${(transaction.amount / 100).toFixed(2)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Purchase Credits */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Purchase Credits</CardTitle>
                  <CardDescription>
                    Buy credits to generate research reports
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {creditPackages.map((pkg) => (
                    <motion.div
                      key={pkg.credits}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card className={`cursor-pointer transition-colors ${
                        pkg.popular ? 'ring-2 ring-blue-500 dark:ring-blue-400' : ''
                      }`}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-semibold">{pkg.credits} Credits</div>
                              <div className="text-sm text-muted-foreground">
                                ${(pkg.price / 100).toFixed(2)}
                              </div>
                            </div>
                            <div className="text-right">
                              {pkg.popular && (
                                <Badge className="mb-1">Most Popular</Badge>
                              )}
                              {pkg.savings && (
                                <div className="text-xs text-green-600 dark:text-green-400">
                                  Save {pkg.savings}
                                </div>
                              )}
                            </div>
                          </div>
                          <Button
                            className="w-full"
                            variant={pkg.popular ? "default" : "outline"}
                            disabled={purchaseCredits.isPending && selectedPackage?.credits === pkg.credits}
                            onClick={() => handlePurchase(pkg)}
                          >
                            {purchaseCredits.isPending && selectedPackage?.credits === pkg.credits
                              ? 'Processing...'
                              : 'Purchase'
                            }
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Usage Guidelines */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">How Credits Work</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <div className="font-medium">1 Credit = 1 Report</div>
                      <div className="text-muted-foreground">Each research report costs 1 credit</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <div className="font-medium">No Expiration</div>
                      <div className="text-muted-foreground">Credits never expire</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <div className="font-medium">Bulk Discounts</div>
                      <div className="text-muted-foreground">Save more with larger packages</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}