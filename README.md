# AI Interface Prototype

A modern, accessible AI-driven user interface prototype built with React, TypeScript, and Tailwind CSS. This project demonstrates best practices in frontend development with a focus on accessibility, user experience, and modern web technologies.

## 🎯 Overview

This prototype showcases a comprehensive AI interface with the following key features:

- **Multi-Model Support**: Switch between different AI models (GPT-4, Claude, Gemini, etc.)
- **Template System**: Create, save, and manage reusable prompt templates
- **Advanced Parameters**: Fine-tune AI responses with adjustable parameters
- **Rich Chat Interface**: Support for code blocks, syntax highlighting, and copy-to-clipboard
- **Accessibility-First**: WCAG compliant with full keyboard navigation and screen reader support
- **Theme Support**: Dark/light modes with system preference detection
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Export Functionality**: Download chat history as JSON

## 🛠 Tech Stack

- **React 18** - Modern React with functional components and hooks
- **TypeScript** - Strict type checking for better development experience
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Shadcn/ui** - High-quality, accessible component library
- **React Query** - Server state management and caching
- **React Router** - Client-side routing
- **Framer Motion** - Smooth animations and transitions (ready for integration)
- **Vite** - Fast build tool and development server

## ✨ Features

### 🤖 Model Selector
- Dropdown interface for selecting AI models
- Model information including provider, capabilities, and token limits
- Accessible with proper ARIA labels and keyboard navigation

### 📝 Prompt Editor with Templates
- Rich text editor for crafting prompts
- Template library with categories (Development, Communication, Creative, Documentation)
- Save and load custom templates
- Template search and filtering
- Keyboard shortcuts (Ctrl+Enter to send)

### ⚙️ Parameters Panel
- Interactive sliders for AI parameters:
  - **Temperature**: Control randomness (0.0 - 2.0)
  - **Max Tokens**: Set response length (100 - 4096)
  - **Top P**: Nucleus sampling parameter (0.1 - 1.0)
  - **Frequency Penalty**: Reduce repetition (0.0 - 2.0)
- Tooltips with parameter explanations
- Real-time parameter display

### 💬 Chat Area with Rich Formatting
- Message bubbles with user/assistant differentiation
- Code block syntax highlighting
- Copy-to-clipboard functionality
- Export chat history as JSON
- Message timestamps and metadata
- Automatic scrolling to new messages
- Support for markdown-style formatting

### 🎨 Theme Toggle + Accessibility
- Light/dark theme switching
- System preference detection
- High contrast support
- Focus management and keyboard navigation
- ARIA labels and roles throughout
- Screen reader compatibility

### 📱 Responsive Layout
- Mobile-first design approach
- Collapsible sidebar for smaller screens
- Adaptive grid layouts
- Touch-friendly interface elements
- Smooth animations and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd /workspace/shadcn-ui
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
pnpm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── ChatArea.tsx    # Chat interface component
│   ├── ModelSelector.tsx # AI model selection
│   ├── ParametersPanel.tsx # AI parameters control
│   ├── PromptEditor.tsx # Prompt input and templates
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── TemplateManager.tsx # Template CRUD operations
│   └── ThemeToggle.tsx # Dark/light theme switcher
├── contexts/           # React Context providers
│   ├── AIContext.tsx   # AI state management
│   └── ThemeContext.tsx # Theme management
├── lib/               # Utility functions
│   ├── mockApi.ts     # Mock API functions
│   └── utils.ts       # Helper utilities
├── pages/             # Route components
│   ├── AIInterface.tsx # Main AI interface
│   ├── Index.tsx      # Landing page
│   └── NotFound.tsx   # 404 page
├── types/             # TypeScript type definitions
│   └── index.ts       # Shared types
├── App.tsx            # Main app component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## 🎨 Design System

### Color Palette
The interface uses a carefully crafted color system that works in both light and dark modes:
- Primary colors for interactive elements
- Muted colors for secondary content
- Proper contrast ratios for accessibility

### Typography
- System font stack for optimal performance
- Semantic font sizes and weights
- Proper line heights for readability

### Spacing
- Consistent spacing scale using Tailwind's spacing system
- Logical component spacing and padding

## ♿ Accessibility Features

This prototype follows WCAG 2.1 AA guidelines and includes:

### Keyboard Navigation
- Full keyboard navigation support
- Logical tab order throughout the interface
- Keyboard shortcuts for common actions
- Focus indicators on all interactive elements

### Screen Reader Support
- Proper semantic HTML structure
- ARIA labels and descriptions
- Live regions for dynamic content updates
- Alternative text for visual elements

### Visual Accessibility
- High contrast color schemes
- Scalable interface that works with browser zoom
- Clear focus indicators
- Sufficient color contrast ratios

### Motor Accessibility
- Large touch targets (minimum 44px)
- Drag-and-drop alternatives
- No time-limited interactions

## 🧪 Component Documentation

### Ready for Storybook Integration

The components are structured to easily integrate with Storybook for component documentation:

```typescript
// Example Storybook story structure
export default {
  title: 'Components/ModelSelector',
  component: ModelSelector,
  parameters: {
    docs: {
      description: {
        component: 'AI model selection dropdown with accessibility support'
      }
    }
  }
};
```

### Component Props
All components are fully typed with TypeScript and include:
- Prop interfaces with JSDoc documentation
- Default props where applicable
- Proper event handler types
- Accessibility props

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific settings:

```env
VITE_API_BASE_URL=your_api_url
VITE_APP_NAME=AI Interface Prototype
```

### Tailwind Configuration
The `tailwind.config.ts` includes:
- Custom color palette
- Component-specific utilities
- Responsive breakpoints
- Animation configurations

## 📊 Mock API

The prototype includes comprehensive mock APIs that simulate real backend functionality:

### Models API
- `fetchModels()` - Get available AI models
- Model metadata including capabilities and limits

### Templates API
- `fetchTemplates()` - Get saved templates
- `saveTemplate()` - Create new templates
- `deleteTemplate()` - Remove templates

### Chat API
- `generateResponse()` - Simulate AI responses
- Context-aware mock responses
- Parameter-based response variation

## 🚢 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Configure build settings:
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
3. Deploy automatically on commits

### Netlify
1. Connect repository to Netlify
2. Set build command: `pnpm run build`
3. Set publish directory: `dist`

### GitHub Pages
1. Build the project: `pnpm run build`
2. Deploy the `dist` folder to GitHub Pages

## 🔮 Future Enhancements

### Planned Features
- [ ] Storybook integration for component documentation
- [ ] Real-time collaboration features
- [ ] Advanced export formats (PDF, Markdown)
- [ ] Plugin system for custom AI providers
- [ ] Conversation branching and history
- [ ] Voice input/output integration
- [ ] Advanced code execution environment

### Performance Optimizations
- [ ] Code splitting for better loading performance
- [ ] Service worker for offline functionality
- [ ] Progressive Web App (PWA) features
- [ ] Advanced caching strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes with proper TypeScript types
4. Ensure accessibility compliance
5. Add tests if applicable
6. Submit a pull request

## WEBSITE : https://shadcn-ui-rho.vercel.app/

## FIGMA : https://shock-web-60895489.figma.site/

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **Shadcn/ui** - For the excellent component library
- **Tailwind CSS** - For the utility-first CSS framework
- **React Team** - For the amazing React ecosystem
- **Accessibility Community** - For guidelines and best practices

---

**Built with ❤️ for modern web development and accessibility**

For questions or support, please open an issue in the repository.    

