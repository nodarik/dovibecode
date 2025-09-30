-- Sample tools data for VibeCompare
INSERT INTO tools (name, slug, description, logo_url, price, release_date, link, faq) VALUES
(
  'VS Code',
  'vs-code',
  'Visual Studio Code is a free source-code editor made by Microsoft for Windows, Linux and macOS. Features include support for debugging, syntax highlighting, intelligent code completion, snippets, code refactoring, and embedded Git.',
  'https://code.visualstudio.com/assets/images/code-stable.png',
  'Free',
  '2015-04-29',
  'https://code.visualstudio.com/',
  '[{"question": "Is VS Code really free?", "answer": "Yes, VS Code is completely free and open source."}, {"question": "What languages does it support?", "answer": "VS Code supports virtually every programming language through extensions."}]'::jsonb
),
(
  'JetBrains IntelliJ IDEA',
  'intellij-idea',
  'IntelliJ IDEA is an integrated development environment written in Java for developing computer software. It is developed by JetBrains and is available as an Apache 2 Licensed community edition, and in a proprietary commercial edition.',
  'https://resources.jetbrains.com/storage/products/intellij-idea/img/meta/intellij-idea_logo_300x300.png',
  'From $169/year',
  '2001-01-01',
  'https://www.jetbrains.com/idea/',
  '[{"question": "What is the difference between Community and Ultimate editions?", "answer": "Community edition is free and focuses on Java development, while Ultimate includes additional frameworks and tools."}, {"question": "Is there a student discount?", "answer": "Yes, students can get all JetBrains products for free."}]'::jsonb
),
(
  'Sublime Text',
  'sublime-text',
  'Sublime Text is a sophisticated text editor for code, markup and prose. You''ll love the slick user interface, extraordinary features and amazing performance.',
  'https://www.sublimetext.com/images/icon.png',
  'From $99',
  '2008-01-18',
  'https://www.sublimetext.com/',
  '[{"question": "Can I use Sublime Text for free?", "answer": "Yes, you can evaluate Sublime Text for free, but a license is required for continued use."}, {"question": "What makes Sublime Text fast?", "answer": "Sublime Text is built from scratch with performance in mind, using a custom UI toolkit."}]'::jsonb
),
(
  'Neovim',
  'neovim',
  'Neovim is a project that seeks to aggressively refactor Vim in order to simplify maintenance and encourage contributions, split the work between multiple developers, enable advanced UIs, and maximize extensibility.',
  'https://neovim.io/images/logo@2x.png',
  'Free',
  '2014-03-30',
  'https://neovim.io/',
  '[{"question": "How is Neovim different from Vim?", "answer": "Neovim is a fork of Vim with better plugin architecture, built-in terminal, and Lua scripting support."}, {"question": "Is it beginner friendly?", "answer": "Neovim has a steep learning curve but offers powerful editing capabilities once mastered."}]'::jsonb
),
(
  'Cursor',
  'cursor',
  'Cursor is an AI-first code editor built for pair-programming with AI. It combines the familiar feel of VS Code with powerful AI features that help you code faster and smarter.',
  'https://cursor.sh/brand/icon.png',
  'From $20/month',
  '2023-03-15',
  'https://cursor.sh/',
  '[{"question": "How does Cursor differ from VS Code?", "answer": "Cursor is built on VS Code but adds native AI integration for code generation, editing, and debugging."}, {"question": "Can I use my existing VS Code extensions?", "answer": "Yes, Cursor is compatible with most VS Code extensions."}]'::jsonb
),
(
  'Zed',
  'zed',
  'Zed is a high-performance, multiplayer code editor from the creators of Atom and Tree-sitter. It combines the power of an IDE with the responsiveness of a lightweight editor.',
  'https://zed.dev/img/logo.png',
  'Free',
  '2022-08-17',
  'https://zed.dev/',
  '[{"question": "What makes Zed fast?", "answer": "Zed is written in Rust and uses GPU acceleration for rendering, making it extremely fast."}, {"question": "Does Zed support collaboration?", "answer": "Yes, Zed has built-in real-time collaboration features."}]'::jsonb
),
(
  'Atom',
  'atom',
  'Atom was a free and open-source text and source code editor for macOS, Linux, and Microsoft Windows with support for plug-ins written in JavaScript, and embedded Git Control, developed by GitHub.',
  'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
  'Free (Discontinued)',
  '2014-02-26',
  'https://github.com/atom/atom',
  '[{"question": "Is Atom still maintained?", "answer": "No, GitHub officially sunset Atom on December 15, 2022."}, {"question": "What should I use instead of Atom?", "answer": "VS Code, Zed, or other modern editors are recommended alternatives."}]'::jsonb
),
(
  'Vim',
  'vim',
  'Vim is a highly configurable text editor built to make creating and changing any kind of text very efficient. It is included as vi with most UNIX systems and with Apple OS X.',
  'https://www.vim.org/images/vim_header.gif',
  'Free',
  '1991-11-02',
  'https://www.vim.org/',
  '[{"question": "How long does it take to learn Vim?", "answer": "Basic Vim can be learned in a few weeks, but mastering it is a continuous journey."}, {"question": "Why do people love Vim?", "answer": "Vim offers unmatched efficiency for text editing once you learn the key bindings and philosophy."}]'::jsonb
);

-- Sample blog posts
INSERT INTO blog_posts (title, slug, content_md, author, published_at) VALUES
(
  'The Rise of AI-Powered Code Editors',
  'ai-powered-code-editors',
  '# The Rise of AI-Powered Code Editors

The landscape of code editors is rapidly evolving with the integration of artificial intelligence. Tools like GitHub Copilot, Cursor, and others are revolutionizing how developers write code.

## What Makes AI Code Editors Special?

AI-powered code editors offer several advantages:

- **Intelligent Code Completion**: Beyond simple autocomplete, these tools understand context and can suggest entire functions
- **Code Generation**: Write natural language comments and watch as AI generates the corresponding code
- **Bug Detection**: AI can spot potential issues before you even run your code
- **Refactoring Assistance**: Get suggestions for improving code structure and performance

## Popular AI Code Editors

### Cursor
Cursor has gained significant traction by building AI capabilities directly into a VS Code-like interface. Its seamless integration makes it easy for developers to adopt.

### GitHub Copilot
While not an editor itself, Copilot''s integration with VS Code, Vim, and other editors has set the standard for AI-assisted coding.

## The Future

As AI continues to advance, we can expect even more sophisticated features like automated testing, documentation generation, and intelligent debugging assistance.

The future of coding is here, and it''s powered by AI.',
  'VibeCompare Team',
  NOW() - INTERVAL ''7 days''
),
(
  'Choosing the Right Code Editor in 2024',
  'choosing-code-editor-2024',
  '# Choosing the Right Code Editor in 2024

With so many excellent code editors available today, choosing the right one can be overwhelming. Here''s a comprehensive guide to help you make the best choice for your needs.

## Key Factors to Consider

### Performance
- **Startup Time**: How quickly does the editor launch?
- **File Handling**: Can it handle large files efficiently?
- **Memory Usage**: Does it consume too much RAM?

### Extensibility
- **Plugin Ecosystem**: Are there plugins for your specific needs?
- **Customization**: Can you tailor the editor to your workflow?
- **Language Support**: Does it support your programming languages well?

### Features
- **Debugging**: Built-in debugging capabilities
- **Git Integration**: Version control features
- **Terminal**: Integrated terminal access
- **Collaboration**: Real-time collaboration features

## Editor Recommendations by Use Case

### Web Development
- **VS Code**: Excellent JavaScript/TypeScript support with great extensions
- **JetBrains WebStorm**: Professional IDE with advanced features

### Systems Programming
- **CLion**: For C/C++ development
- **Rust Analyzer** in VS Code for Rust development

### Data Science
- **PyCharm**: Professional Python IDE
- **Jupyter**: For interactive development

## Conclusion

The best editor is the one that fits your workflow, team requirements, and personal preferences. Don''t be afraid to try multiple options before settling on one.',
  'VibeCompare Team',
  NOW() - INTERVAL ''14 days''
);

-- Sample contact messages
INSERT INTO messages (name, email, message) VALUES
('John Doe', 'john@example.com', 'Great website! Would love to see more AI-powered tools listed.'),
('Jane Smith', 'jane@example.com', 'Could you add support for rating tools? That would be very helpful.');