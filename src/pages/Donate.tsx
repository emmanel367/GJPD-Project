/* 
  Donate Page
  Donation call-to-action with giving options
*/

import Layout from "@/components/Layout";
import { Heart, CreditCard, Building2, Phone, Shield, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

/* Preset donation amounts */
const donationAmounts = [50, 100, 200, 500, 1000];

const Donate = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container text-center">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Support Our Mission
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Your generous donation helps us continue our work in education, healthcare, 
            and community development across Ghana.
          </p>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Donation Form */}
            <Card className="border-0 shadow-elevated">
              <CardHeader>
                <CardTitle className="font-heading text-2xl">Make a Donation</CardTitle>
                <p className="text-muted-foreground">
                  Choose an amount and payment method to complete your donation.
                </p>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  {/* Donation Type */}
                  <div className="space-y-3">
                    <Label>Donation Type</Label>
                    <RadioGroup defaultValue="one-time" className="flex gap-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="one-time" id="one-time" />
                        <Label htmlFor="one-time" className="cursor-pointer">One-time</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="monthly" id="monthly" />
                        <Label htmlFor="monthly" className="cursor-pointer">Monthly</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Amount Selection */}
                  <div className="space-y-3">
                    <Label>Select Amount (GHS)</Label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {donationAmounts.map((amount) => (
                        <Button 
                          key={amount} 
                          type="button"
                          variant="outline"
                          className="hover:bg-primary hover:text-primary-foreground"
                        >
                          {amount}
                        </Button>
                      ))}
                    </div>
                    <div className="mt-3">
                      <Label htmlFor="custom-amount">Or enter custom amount</Label>
                      <div className="relative mt-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">GHS</span>
                        <Input 
                          id="custom-amount" 
                          type="number" 
                          placeholder="Enter amount"
                          className="pl-12"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Donor Information */}
                  <div className="space-y-4">
                    <Label>Your Information</Label>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input placeholder="First Name" />
                      <Input placeholder="Last Name" />
                    </div>
                    <Input type="email" placeholder="Email Address" />
                    <Input type="tel" placeholder="Phone Number (Optional)" />
                  </div>

                  {/* Dedication */}
                  <div className="space-y-2">
                    <Label htmlFor="dedication">Dedication (Optional)</Label>
                    <Input 
                      id="dedication" 
                      placeholder="In memory of... / In honor of..."
                    />
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                    <CreditCard className="w-5 h-5 mr-2" />
                    Donate Now
                  </Button>

                  {/* Security Note */}
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Shield className="w-4 h-4" />
                    <span>Your donation is secure and encrypted</span>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Why Donate / Other Ways */}
            <div className="space-y-8">
              {/* Impact */}
              <Card className="border-0 shadow-card bg-secondary/50">
                <CardHeader>
                  <CardTitle className="font-heading text-xl">Your Impact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">GHS 50</p>
                      <p className="text-sm text-muted-foreground">Provides school supplies for a child for a term</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">GHS 100</p>
                      <p className="text-sm text-muted-foreground">Funds a health screening for 5 community members</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">GHS 500</p>
                      <p className="text-sm text-muted-foreground">Supports vocational training for a young person</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">GHS 1000</p>
                      <p className="text-sm text-muted-foreground">Provides food relief for a family for one month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Other Ways to Give */}
              <Card className="border-0 shadow-card">
                <CardHeader>
                  <CardTitle className="font-heading text-xl">Other Ways to Give</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Bank Transfer */}
                  <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
                    <Building2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Bank Transfer</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Ghana Catholic Bishops' Conference<br />
                        Account No: 0012345678901<br />
                        Bank: Ghana Commercial Bank<br />
                        Branch: Airport City
                      </p>
                    </div>
                  </div>

                  {/* Mobile Money */}
                  <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
                    <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Mobile Money</h4>
                      <p className="text-sm text-muted-foreground">
                        MTN: 024 XXX XXXX<br />
                        Vodafone: 020 XXX XXXX<br />
                        AirtelTigo: 027 XXX XXXX
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tax Note */}
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm text-foreground">
                  <strong>Tax Deductible:</strong> The Ghana Catholic Bishops' Conference 
                  is a registered non-profit organization. Your donation may be tax-deductible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Donate;
