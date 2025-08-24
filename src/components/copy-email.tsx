'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const email = 'strievoagency@gmail.com';

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <div className="mt-8">
      <Button
        variant="outline"
        size="lg"
        onClick={copyToClipboard}
        className="text-lg px-8 py-4 lg:px-12 lg:py-6 border-2 border-gray-300 text-gray-600 hover:border-emerald-600 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        {copied ? (
          <div className="flex items-center gap-2">
            <Check className="h-5 w-5" />
            <span>Email Copied!</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Copy className="h-5 w-5" />
            <span>Copy Email Address</span>
          </div>
        )}
      </Button>
    </div>
  );
}