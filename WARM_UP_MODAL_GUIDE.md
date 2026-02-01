# FAST30™ Warm-Up Modal Component

## 📋 Overview
A reusable modal popup component for displaying warm-up instructions across all FAST30™ fitness apps. Fully customizable and matches the FAST30™ design system.

---

## 🎨 Design Specifications

### Colors
- **Background**: `#1A1A1A` (dark gray card)
- **Backdrop**: `black/80` with blur
- **Text**: White primary, `#A0A0A0` secondary
- **Accent**: `#FAFF04` (yellow bullets, hover states)

### Typography
- **Title**: Monument Extended, 28px, Font Weight 400
- **Body**: Circular (system default), 16px
- **List Items**: White with yellow bullet points

### Spacing
- **Modal Padding**: 24px (p-6)
- **Border Radius**: 24px (rounded-3xl)
- **Max Width**: 448px (max-w-md)

---

## 📦 Component Location
`/src/app/components/WarmUpModal.tsx`

---

## 🚀 Basic Usage

```tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import WarmUpModal from './components/WarmUpModal';

const MyComponent = () => {
  const [isWarmUpOpen, setIsWarmUpOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <button onClick={() => setIsWarmUpOpen(true)}>
        Show Warm-Up
      </button>

      <WarmUpModal
        isOpen={isWarmUpOpen}
        onClose={() => setIsWarmUpOpen(false)}
        onViewExercises={() => {
          setIsWarmUpOpen(false);
          navigate('/warm-up-exercises');
        }}
      />
    </>
  );
};
```

---

## ⚙️ Props Reference

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `isOpen` | `boolean` | ✅ Yes | - | Controls modal visibility |
| `onClose` | `() => void` | ✅ Yes | - | Called when modal closes |
| `onViewExercises` | `() => void` | ❌ No | `undefined` | Button click handler (button hidden if omitted) |
| `warmUpItems` | `string[]` | ❌ No | Pull-ups list | Array of warm-up exercises |
| `title` | `string` | ❌ No | "Be Sure To Warm Up" | Modal title |
| `description` | `string` | ❌ No | Default description | Intro text above list |
| `buttonText` | `string` | ❌ No | "Warm-Up Exercises" | Button label |

---

## 📝 Exercise-Specific Content

### Push-Ups App
```tsx
<WarmUpModal
  warmUpItems={[
    'Arm Circles & Shoulder Rolls',
    'Band Pull Aparts',
    'Wrist & Elbow Mobility',
    'Light Push-Ups on Knees',
    'Plank Hold (20-30 seconds)'
  ]}
/>
```

### Pull-Ups App (Default)
```tsx
<WarmUpModal
  warmUpItems={[
    'Arm Circles & Shoulder Rolls',
    'Active Hangs (Scapular Pullups)',
    'Band Pull Aparts',
    'Wrist & Elbow Mobility',
    'Light Inverted Rows or Lat Pulldowns'
  ]}
/>
```

### Sit-Ups App
```tsx
<WarmUpModal
  description="Always start with a 5-10 minute warm-up to prepare your core and lower back. Include:"
  warmUpItems={[
    'Cat-Cow Stretches',
    'Pelvic Tilts',
    'Hip Circles',
    'Dead Bug Exercise',
    'Bird Dog Hold'
  ]}
/>
```

### Burpees App
```tsx
<WarmUpModal
  description="Always start with a 5-10 minute warm-up for full-body preparation. Include:"
  warmUpItems={[
    'Jumping Jacks',
    'High Knees',
    'Arm Circles & Shoulder Rolls',
    'Inchworms',
    'Dynamic Leg Swings'
  ]}
/>
```

### Squats App
```tsx
<WarmUpModal
  description="Always start with a 5-10 minute warm-up to prepare your legs and hips. Include:"
  warmUpItems={[
    'Leg Swings (Forward/Back)',
    'Hip Circles',
    'Bodyweight Squats',
    'Walking Lunges',
    'Ankle Mobility Exercises'
  ]}
/>
```

---

## 💡 Common Use Cases

### 1. Show on First Workout Only
```tsx
React.useEffect(() => {
  const hasSeenWarmUp = localStorage.getItem('hasSeenWarmUp');
  if (!hasSeenWarmUp) {
    setIsWarmUpOpen(true);
    localStorage.setItem('hasSeenWarmUp', 'true');
  }
}, []);
```

### 2. Info Modal (No Button)
```tsx
<WarmUpModal
  isOpen={isWarmUpOpen}
  onClose={() => setIsWarmUpOpen(false)}
  // Don't pass onViewExercises
/>
```

### 3. Custom Button Action
```tsx
<WarmUpModal
  isOpen={isWarmUpOpen}
  onClose={() => setIsWarmUpOpen(false)}
  onViewExercises={() => {
    setIsWarmUpOpen(false);
    window.open('https://youtube.com/warm-up-video', '_blank');
  }}
  buttonText="Watch Video"
/>
```

### 4. Trigger from Anywhere
```tsx
// In any component
<button 
  onClick={() => setIsWarmUpOpen(true)}
  className="text-[#FAFF04] text-sm underline"
>
  Warm-Up Tips
</button>
```

---

## 🎯 Integration Points

### Recommended Locations to Add Warm-Up Modal:

1. **Active Workout Screen** - Before starting workout
2. **Workout Detail Screen** - In header or info section  
3. **First-Time User Flow** - Auto-show on Day 1
4. **Settings/Help Section** - Always accessible
5. **Exercise Instructions** - Context-specific warm-ups

---

## 🔧 Customization Examples

### Change Modal Size
```tsx
// In WarmUpModal.tsx, update the container div:
<div className="bg-[#1A1A1A] rounded-3xl p-6 max-w-lg w-full">
  {/* Larger: max-w-lg, max-w-xl, max-w-2xl */}
  {/* Smaller: max-w-sm, max-w-xs */}
</div>
```

### Change Colors for Different Brand
```tsx
// Replace in WarmUpModal.tsx:
bg-[#1A1A1A] → bg-[#YOUR_COLOR]
text-[#FAFF04] → text-[#YOUR_ACCENT]
text-[#A0A0A0] → text-[#YOUR_SECONDARY]
```

### Add Icon to Title
```tsx
import { Flame } from 'lucide-react';

<h2 className="flex items-center gap-2 text-[28px]...">
  <Flame className="w-7 h-7 text-[#FAFF04]" />
  {title}
</h2>
```

---

## ✅ Accessibility Features

- ✅ **Click outside to close** - Backdrop click closes modal
- ✅ **X button** - Clear close action in top right
- ✅ **Focus trap** - Modal content is contained
- ✅ **Semantic HTML** - Proper heading and list structure
- ✅ **Keyboard accessible** - All interactive elements focusable

---

## 🎬 Animation (Optional Enhancement)

To add slide-up animation, update the modal container:

```tsx
<div 
  className="bg-[#1A1A1A] rounded-3xl p-6 max-w-md w-full pointer-events-auto relative
    animate-[slideUp_0.3s_ease-out]"
  onClick={(e) => e.stopPropagation()}
>
```

Add to `/src/styles/theme.css`:
```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

## 📱 Responsive Behavior

The modal is fully responsive:
- **Mobile**: Full width with 20px side margins (p-5)
- **Tablet/Desktop**: Max width 448px, centered
- **Backdrop**: Full screen overlay with blur

---

## 🔄 Version History

- **v1.0** - Initial release with FAST30™ design system
- Supports all exercise types
- Fully customizable props
- Matches exact pixel specifications

---

## 🆘 Troubleshooting

### Modal doesn't appear
- ✅ Check `isOpen` is set to `true`
- ✅ Verify z-index isn't being overridden
- ✅ Ensure component is rendered in DOM

### Button not showing
- ✅ Pass `onViewExercises` prop
- ✅ Check that prop is a function

### Styling looks different
- ✅ Verify Tailwind v4.0 is configured
- ✅ Check `/src/styles/theme.css` has FAST30™ tokens
- ✅ Ensure Monument Extended font is loaded

---

## 📞 Support

For questions or issues:
1. Check `/src/app/examples/WarmUpModalExamples.tsx` for usage patterns
2. Review component source: `/src/app/components/WarmUpModal.tsx`
3. Ensure all FAST30™ dependencies are installed
