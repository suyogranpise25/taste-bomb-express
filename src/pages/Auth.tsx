import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { z } from 'zod';

const fullNameSchema = z.string().trim().min(2, 'Please enter your full name');
const codeSchema = z.string().regex(/^\d{6}$/, 'Enter the 6-digit code');

function normalizePhoneNumber(value: string) {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, '');

  if (trimmed.startsWith('+')) {
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }

  const localDigits = digits.startsWith('0') && digits.length === 11 ? digits.slice(1) : digits;
  return localDigits.length === 10 ? `+91${localDigits}` : null;
}

export default function Auth() {
  const [fullName, setFullName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { requestPhoneCode, verifyPhoneCode, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    let normalizedPhone: string | null = null;

    try {
      fullNameSchema.parse(fullName);
      normalizedPhone = normalizePhoneNumber(phoneInput);
      if (!normalizedPhone) {
        toast.error('Enter a valid mobile number with its country code');
        return;
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      }
      return;
    }

    setLoading(true);
    const { error } = await requestPhoneCode(normalizedPhone, fullName.trim());

    if (error) {
      toast.error(error.message);
    } else {
      setPhone(normalizedPhone);
      setCodeSent(true);
      toast.success('Verification code sent');
    }
    setLoading(false);
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      codeSchema.parse(code.trim());
    } catch (error) {
      if (error instanceof z.ZodError) toast.error(error.errors[0].message);
      return;
    }

    setLoading(true);
    const { error } = await verifyPhoneCode(phone, code.trim());

    if (error) {
      toast.error('That code could not be verified. Check it and try again.');
    } else {
      toast.success('You’re signed in');
      navigate('/');
    }
    setLoading(false);
  };

  const handleResendCode = async () => {
    setLoading(true);
    const { error } = await requestPhoneCode(phone, fullName.trim());
    if (error) toast.error(error.message);
    else toast.success('A new code has been sent');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="text-4xl mb-2" aria-hidden="true">🍔</div>
          <CardTitle className="text-2xl font-bold">Taste Bomb</CardTitle>
          <CardDescription>
            {codeSent ? `Enter the code sent to ${phone}` : 'Order Before 5 minutes!'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!codeSent ? (
            <form onSubmit={handleRequestCode} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="full-name">Full name</Label>
                <Input
                  id="full-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile-number">Mobile number</Label>
                <Input
                  id="mobile-number"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="98765 43210"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground">India numbers use +91; add +country code for other numbers.</p>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Sending code…' : 'Continue'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="verification-code">Verification code</Label>
                <Input
                  id="verification-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="6-digit code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Verifying…' : 'Verify and continue'}
              </Button>
              <div className="flex items-center justify-between text-sm">
                <Button type="button" variant="ghost" onClick={() => setCodeSent(false)} disabled={loading}>
                  Change details
                </Button>
                <Button type="button" variant="ghost" onClick={handleResendCode} disabled={loading}>
                  Resend code
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}