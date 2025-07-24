
import { GlassCard } from '@/components/ui/glass-card';

export default function GlassEffectPreviewPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 z-0"></div>
      <div className="jumbo"></div>
      <div className="relative z-10">
        <GlassCard className="p-10 w-full max-w-md text-foreground">
            <h1 className="text-2xl font-bold mb-4">Liquid Glass Effect</h1>
            <p className="text-sm text-muted-foreground">This is a demonstration of the frosted glass effect. It uses a backdrop blur, semi-transparent background, and a light border to create the illusion of glass.</p>
        </GlassCard>
      </div>
    </div>
  );
}
