import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsappIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <MessageCircle {...props} strokeWidth="2.8" />
);