import { AIModel, Template } from '@/types';

// Mock AI Models
export const mockModels: AIModel[] = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    maxTokens: 8192,
    description: 'Most capable GPT-4 model, great for complex tasks'
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    maxTokens: 4096,
    description: 'Fast and efficient for most conversational tasks'
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    maxTokens: 4096,
    description: 'Anthropic\'s most powerful model for complex reasoning'
  },
  {
    id: 'claude-3-sonnet',
    name: 'Claude 3 Sonnet',
    provider: 'Anthropic',
    maxTokens: 4096,
    description: 'Balanced performance and speed'
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    maxTokens: 2048,
    description: 'Google\'s advanced multimodal AI model'
  }
];

// Mock Templates
export const mockTemplates: Template[] = [
  {
    id: '1',
    name: 'Code Review',
    content: 'Please review the following code for:\n- Best practices\n- Performance optimization\n- Security considerations\n- Code clarity\n\nCode:\n```\n{code}\n```',
    category: 'Development',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'Email Writer',
    content: 'Write a professional email with the following details:\n- Recipient: {recipient}\n- Subject: {subject}\n- Main points: {main_points}\n- Tone: {tone}\n\nPlease make it concise and clear.',
    category: 'Communication',
    createdAt: '2024-01-14T14:20:00Z'
  },
  {
    id: '3',
    name: 'Bug Report Analysis',
    content: 'Analyze this bug report and provide:\n1. Root cause analysis\n2. Potential solutions\n3. Prevention strategies\n4. Testing recommendations\n\nBug Report:\n{bug_report}',
    category: 'Development',
    createdAt: '2024-01-13T09:15:00Z'
  },
  {
    id: '4',
    name: 'Creative Writing',
    content: 'Write a creative piece with these elements:\n- Genre: {genre}\n- Setting: {setting}\n- Main character: {character}\n- Conflict: {conflict}\n- Word count: approximately {word_count} words',
    category: 'Creative',
    createdAt: '2024-01-12T16:45:00Z'
  },
  {
    id: '5',
    name: 'Technical Documentation',
    content: 'Create technical documentation for:\n- Feature/Component: {feature_name}\n- Purpose: {purpose}\n- Usage: {usage_instructions}\n- Parameters: {parameters}\n- Examples: {examples}\n\nMake it developer-friendly and comprehensive.',
    category: 'Documentation',
    createdAt: '2024-01-11T11:30:00Z'
  }
];

// Mock API functions
export const fetchModels = async (): Promise<AIModel[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockModels;
};

export const fetchTemplates = async (): Promise<Template[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockTemplates;
};

export const saveTemplate = async (template: Omit<Template, 'id' | 'createdAt'>): Promise<Template> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  const newTemplate: Template = {
    ...template,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString()
  };
  return newTemplate;
};

export const deleteTemplate = async (templateId: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  // In a real app, this would delete from the backend
};

// Predefined responses for common questions
const predefinedResponses: { [key: string]: string } = {
  'hi': 'Hello! I\'m your Real-time Growth Predictor AI assistant. How can I help you with growth predictions and analytics today?',
  'hello': 'Hi there! Welcome to RGP AI. I\'m here to assist you with growth predictions, analytics, and business insights.',
  'who are you': 'I\'m the Real-time Growth Predictor AI (RGP), designed to help you with growth analytics and predictions. I specialize in forecasting business trends and providing actionable insights.',
  'what can you do': `I can help you with several growth-related tasks:

## Growth Prediction Services:
- **Revenue Forecasting** - Predict future revenue based on historical data
- **Market Trend Analysis** - Analyze market patterns and growth opportunities  
- **Customer Growth Metrics** - Track and predict customer acquisition and retention
- **Business Performance Analytics** - Comprehensive business growth analysis

## Key Features:
- Real-time data processing
- Advanced predictive algorithms
- Interactive dashboards and visualizations
- Custom growth models
- Risk assessment and scenario planning

What specific growth challenge can I help you with?`,
  'help': `I'm here to help with your growth prediction needs! Here are some ways I can assist:

## Quick Start Guide:
1. **Ask about growth predictions** - "How can I predict my revenue growth?"
2. **Request data analysis** - "Analyze my business metrics"
3. **Get forecasting insights** - "What growth trends should I expect?"
4. **Learn about features** - "What analytics tools do you offer?"

## Popular Questions:
- "How accurate are your predictions?"
- "What data do you need for analysis?"
- "Can you help with market forecasting?"
- "How do I interpret growth metrics?"

Just ask me anything about growth prediction and analytics!`,
  'how does this work': `RGP uses advanced AI algorithms to analyze data patterns and predict growth trends. Here's how it works:

## Process Overview:
1. **Data Collection** - Gather historical business metrics, market data, and performance indicators
2. **Pattern Analysis** - Use machine learning to identify trends, seasonality, and growth patterns
3. **Predictive Modeling** - Apply statistical models and AI algorithms to forecast future outcomes
4. **Validation** - Cross-validate predictions against market conditions and historical accuracy
5. **Insights Generation** - Provide actionable recommendations and growth strategies

Would you like me to explain any specific aspect in more detail?`,
  'thank you': 'You\'re welcome! I\'m always here to help with your growth prediction needs. Feel free to ask about analytics, forecasting, or any business growth questions.',
  'thanks': 'My pleasure! If you need assistance with growth predictions, market analysis, or business forecasting, just let me know.',
  'bye': 'Goodbye! Come back anytime you need help with growth predictions and analytics. Good luck with your business growth!',
  'goodbye': 'See you later! I\'ll be here whenever you need growth prediction assistance or business analytics support.',
  'demo': `You're currently experiencing the RGP AI demo! Here's what you can explore:

## Try These Features:
### **Ask Growth Questions**
- "How do I predict revenue growth?"
- "What metrics should I track?"
- "Can you analyze market trends?"

## Demo Highlights:
- ✅ Intelligent conversation and responses
- ✅ Growth prediction expertise
- ✅ Real-time interaction capabilities
- ✅ Comprehensive business insights

What aspect of growth prediction would you like to explore first?`,
  'features': `RGP offers comprehensive growth prediction capabilities:

## Core Features:
### **Predictive Analytics**
- Revenue and sales forecasting
- Customer growth predictions
- Market trend analysis
- Scenario planning and modeling

### **Real-time Processing**
- Live data integration
- Continuous model updates
- Instant prediction refreshing

### **Advanced Visualization**
- Interactive dashboards
- Trend charts and graphs
- Custom reporting tools

Which features are most important for your growth prediction needs?`
};

function findBestMatch(input: string): string {
  const normalizedInput = input.toLowerCase().trim();
  
  // Direct match
  if (predefinedResponses[normalizedInput]) {
    return predefinedResponses[normalizedInput];
  }
  
  // Partial match - check if input contains any key
  for (const [key, response] of Object.entries(predefinedResponses)) {
    if (normalizedInput.includes(key) || key.includes(normalizedInput)) {
      return response;
    }
  }
  
  // Check for common growth-related keywords
  if (normalizedInput.includes('growth') || normalizedInput.includes('predict') || normalizedInput.includes('forecast')) {
    return `I understand you're interested in growth prediction! I can help with:

- Revenue forecasting and business growth analysis
- Market trend predictions and analytics
- Customer growth and retention metrics
- Data-driven growth strategies

Try asking specific questions like:
- "What can you do?"
- "How does growth prediction work?"
- "Help me with forecasting"

What specific growth challenge can I help you with?`;
  }
  
  // Default response
  return `I'm your Real-time Growth Predictor AI assistant, specialized in business growth analytics and forecasting. 

I can help you with:
- Growth predictions and forecasting
- Business analytics and insights  
- Market trend analysis
- Data-driven growth strategies

Try asking:
- "Hi" or "Hello" to get started
- "What can you do?" to learn about my capabilities
- "Help" for guidance on using RGP AI
- "Demo" to explore features

What growth prediction question can I help you with?`;
}

export const generateResponse = async (
  message: string,
  model: AIModel,
  parameters: { temperature: number; maxTokens: number; topP: number; frequencyPenalty: number }
): Promise<string> => {
  // Simulate AI response generation with shorter delay for better UX
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
  
  // Use predefined responses for better user experience
  const response = findBestMatch(message);
  
  return response;
};