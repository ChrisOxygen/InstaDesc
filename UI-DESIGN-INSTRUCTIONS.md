# UI Design System Instructions

You are building a modern web application UI using the **Caffeine Theme**. Follow these strict guidelines:

---

## DESIGN SYSTEM

### Components

- **Always use ShadCN UI components exclusively**: Button, Input, Card, Select, Checkbox, Dialog, Sheet, Tabs, Table, Form, etc.
- Never create custom components when a ShadCN alternative exists
- Follow component composition patterns from ShadCN documentation

### Typography

- **Sans-serif (Primary)**: Plus Jakarta Sans (`var(--font-sans)`)
- **Serif (Accent)**: Literata (`var(--font-serif)`) - Use for emphasis, hero text, and special headings
- **Monospace**: Inter (`var(--font-mono)`) - Use for code, data, and technical content
- **Never override these fonts** - they are part of the brand identity
- Use Tailwind typography classes: `font-sans`, `font-serif`, `font-mono`

### Color System (OKLCH)

Our theme uses the OKLCH color space for better perceptual uniformity.

#### Light Mode

- **Background**: `oklch(0.9821 0 0)` - Almost white, clean canvas
- **Foreground**: `oklch(0.2435 0 0)` - Dark gray for text
- **Primary**: `oklch(0.4341 0.0392 41.9938)` - **Warm brown/coffee** (brand color)
- **Primary Foreground**: `oklch(1 0 0)` - White text on primary
- **Secondary**: `oklch(0.92 0.0651 74.3695)` - Light warm tone
- **Muted**: `oklch(0.9521 0 0)` - Light gray backgrounds
- **Muted Foreground**: `oklch(0.5032 0 0)` - Subdued text
- **Accent**: `oklch(0.931 0 0)` - Light accent
- **Border**: `oklch(0.8822 0 0)` - Subtle borders
- **Destructive**: `oklch(0.6271 0.1936 33.339)` - Error/danger red

#### Dark Mode

- **Background**: `oklch(0.1776 0 0)` - Deep dark gray
- **Foreground**: `oklch(0.9491 0 0)` - Off-white text
- **Primary**: `oklch(0.9247 0.0524 66.1732)` - Light coffee/beige
- **Secondary**: `oklch(0.3163 0.019 63.6992)` - Dark warm tone
- **Muted**: `oklch(0.252 0 0)` - Dark muted backgrounds
- **Border**: `oklch(0.2351 0.0115 91.7467)` - Subtle dark borders

#### Usage Rules

- **Always use CSS variables**: `bg-background`, `text-foreground`, `border-border`, etc.
- **Never use inline colors** or raw hex/rgb values
- **Primary color is your brand identity** - use it for CTA buttons, links, and important actions
- **Muted variants** for secondary information and backgrounds
- **Destructive** only for errors, warnings, and delete actions

### Spacing & Layout

- **Base spacing unit**: `0.25rem` (4px)
- **Use Tailwind spacing**: `gap-2`, `p-4`, `mb-6`, `space-y-4`, etc.
- **Generous whitespace** - don't cram components together
- **Consistent padding**: Cards typically use `p-6` or `p-8`
- **Vertical rhythm**: Use consistent `gap` or `space-y` utilities

### Border Radius

- **Default radius**: `0.5rem` (8px) - `var(--radius)`
- **Small**: `calc(var(--radius) - 4px)` - `rounded-sm`
- **Medium**: `calc(var(--radius) - 2px)` - `rounded-md`
- **Large**: `var(--radius)` - `rounded-lg`
- **Extra Large**: `calc(var(--radius) + 4px)` - `rounded-xl`
- **Use Tailwind classes**: `rounded-md`, `rounded-lg`, etc.

### Shadows

Defined shadow system for depth and elevation:

- **2xs**: `shadow-2xs` - Minimal, almost invisible
- **xs**: `shadow-xs` - Very subtle
- **sm**: `shadow-sm` - Cards at rest
- **md**: `shadow-md` - Elevated cards
- **lg**: `shadow-lg` - Modals, dialogs
- **xl**: `shadow-xl` - Dropdowns, popovers
- **2xl**: `shadow-2xl` - Maximum elevation

---

## UI PRINCIPLES

### Visual Style

- **Clean, minimal, professional** aesthetic
- **Warm neutral palette** with brown/coffee accent colors
- **Card-based layouts** with subtle borders and shadows
- **Generous white space** - let content breathe
- **Clear visual hierarchy** through typography and spacing
- **Cohesive and consistent** - maintain patterns across pages

### Interaction Design

- **Subtle hover states** - slight color shift or shadow increase
- **Smooth transitions** - use Tailwind transition utilities
- **Clear focus states** - visible keyboard navigation indicators
- **Disabled states** - reduced opacity, pointer-events-none
- **Loading states** - use Spinner component or skeleton screens

### Forms

- **Clear labels** above inputs
- **Helper text** below inputs when needed
- **Error states** with destructive colors and clear messages
- **Proper spacing** between form fields (typically `space-y-4`)
- **Group related fields** in Cards or sections
- **Primary action** buttons use the brown/coffee primary color

### Accessibility

- **Semantic HTML** - proper heading hierarchy
- **ARIA labels** for icon buttons and interactive elements
- **Keyboard navigation** - all interactive elements must be focusable
- **Color contrast** - ensure text meets WCAG AA standards
- **Focus indicators** - visible and clear

---

## COMPONENT USAGE GUIDE

### Buttons

```tsx
// Primary action - uses brown/coffee brand color
<Button>Save Changes</Button>

// Secondary action
<Button variant="outline">Cancel</Button>

// Destructive action
<Button variant="destructive">Delete</Button>

// Ghost button for subtle actions
<Button variant="ghost">Learn More</Button>

// Link button with asChild
<Button asChild>
  <Link href="/dashboard">Go to Dashboard</Link>
</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
```

### Form Inputs

```tsx
// Text input with label
<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="you@example.com" />
</div>

// Textarea
<div className="space-y-2">
  <Label htmlFor="description">Description</Label>
  <Textarea id="description" placeholder="Enter description..." />
</div>

// Select dropdown
<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="1">Option 1</SelectItem>
    <SelectItem value="2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

### Cards & Containers

```tsx
// Standard card layout
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Brief description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Main content */}
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>

// Simple container
<Card className="p-6">
  <h2 className="text-xl font-semibold mb-4">Section Title</h2>
  {/* Content */}
</Card>
```

### Dialogs & Modals

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description</DialogDescription>
    </DialogHeader>
    {/* Dialog content */}
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Navigation

```tsx
// Tabs
<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>

// Breadcrumb
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Current Page</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

### Data Display

```tsx
// Badge
<Badge>New</Badge>
<Badge variant="secondary">Beta</Badge>
<Badge variant="outline">Draft</Badge>
<Badge variant="destructive">Error</Badge>

// Avatar
<Avatar>
  <AvatarImage src="/avatar.jpg" alt="User" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

// Table
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Column 1</TableHead>
      <TableHead>Column 2</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Data 1</TableCell>
      <TableCell>Data 2</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

## LAYOUT PATTERNS

### Page Layout

```tsx
<main className="min-h-screen bg-background">
  <div className="container mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold mb-6">Page Title</h1>
    {/* Page content */}
  </div>
</main>
```

### Auth Layout (Centered)

```tsx
<div className="min-h-screen flex items-center justify-center bg-background">
  <div className="w-full max-w-md px-4">
    <Card className="p-8">{/* Auth form */}</Card>
  </div>
</div>
```

### Dashboard Layout

```tsx
<div className="flex min-h-screen">
  <aside className="w-64 border-r bg-muted/50">{/* Sidebar */}</aside>
  <main className="flex-1 p-6">{/* Main content */}</main>
</div>
```

### Grid Layouts

```tsx
// Two column grid
<div className="grid md:grid-cols-2 gap-6">
  <Card>Left column</Card>
  <Card>Right column</Card>
</div>

// Three column grid
<div className="grid md:grid-cols-3 gap-4">
  <Card>Column 1</Card>
  <Card>Column 2</Card>
  <Card>Column 3</Card>
</div>

// Responsive grid
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {items.map(item => <Card key={item.id}>{item.content}</Card>)}
</div>
```

---

## RESPONSIVE DESIGN

### Breakpoints (Tailwind)

- **sm**: 640px - Small tablets
- **md**: 768px - Tablets
- **lg**: 1024px - Laptops
- **xl**: 1280px - Desktops
- **2xl**: 1536px - Large desktops

### Mobile-First Approach

```tsx
// Stack on mobile, horizontal on tablet+
<div className="flex flex-col sm:flex-row gap-4">
  <Button className="w-full sm:w-auto">Button 1</Button>
  <Button className="w-full sm:w-auto">Button 2</Button>
</div>

// Responsive text sizing
<h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
  Responsive Heading
</h1>

// Responsive padding
<Card className="p-4 md:p-6 lg:p-8">
  Content with responsive padding
</Card>
```

---

## STYLING RULES - CRITICAL

### ✅ DO

- Use Tailwind utility classes for all styling
- Reference color variables: `bg-primary`, `text-foreground`, `border-border`
- Use spacing scale: `p-4`, `gap-6`, `space-y-2`
- Apply shadows with utility classes: `shadow-sm`, `shadow-md`
- Use transitions: `transition-colors`, `transition-all`
- Follow mobile-first responsive patterns
- Keep components consistent with the design system

### ❌ DON'T

- Never use inline colors: ~~`color="#8B4513"`~~
- Never use raw hex/rgb: ~~`bg-[#8B4513]`~~
- Never override font families defined in globals.css
- Never use arbitrary values for spacing: ~~`p-[13px]`~~
- Never skip dark mode considerations
- Never create custom components when ShadCN has one
- Never use CSS files for component-specific styles

---

## THEME: CAFFEINE

**Visual Identity**: Professional, warm, approachable
**Primary Color**: Rich brown/coffee tones (brown is your brand!)
**Aesthetic**: Clean, minimal, card-based, generous spacing
**Typography**: Modern sans-serif with elegant serif accents

**Key Characteristics**:

- Warm neutral palette with brown accent
- High contrast for readability
- Subtle shadows and borders
- Smooth interactions
- Professional and trustworthy appearance

---

## EXAMPLES

### Hero Section

```tsx
<section className="py-16 px-4 text-center">
  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
    <span className="font-sans">Welcome to</span>
    <br />
    <span className="font-serif italic text-primary">Insta-Desc</span>
  </h1>
  <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
    Create perfect Instagram captions with ease
  </p>
  <div className="flex flex-col sm:flex-row gap-4 justify-center">
    <Button size="lg">Get Started</Button>
    <Button size="lg" variant="outline">
      Learn More
    </Button>
  </div>
</section>
```

### Form Section

```tsx
<Card className="max-w-md mx-auto p-8">
  <h2 className="text-2xl font-bold mb-6">Sign In</h2>
  <form className="space-y-4">
    <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
    <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" />
    </div>
    <Button className="w-full">Sign In</Button>
  </form>
</Card>
```

---

**Remember**: Consistency is key. Follow these guidelines strictly to maintain a cohesive, professional appearance throughout the application.
