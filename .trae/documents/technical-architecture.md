# LinguaJourney 多语种沉浸式学习平台 — 技术架构文档

## 1. 架构设计

本项目采用纯前端实现，所有业务逻辑、状态与数据均运行在浏览器端。通过 `localStorage` 模拟用户会话与持久化数据，便于快速演示全部功能而无需后端服务。

```mermaid
flowchart TD
    subgraph 浏览器层
        A["React 18 + TypeScript"]
        B["React Router 6"]
        C["Tailwind CSS"]
        D["Zustand 状态管理"]
        E["lucide-react 图标"]
    end
    subgraph 数据层
        F["mock 课程 / 练习 JSON"]
        G["localStorage 用户 / 进度 / 社区 / 成就"]
    end
    subgraph 外部服务
        H["Google Fonts 字体加载"]
    end
    A --> B
    A --> C
    A --> D
    A --> E
    D --> F
    D --> G
    A --> H
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 4/5
- **样式方案**：Tailwind CSS 3（使用自定义主题扩展颜色与字体）
- **状态管理**：Zustand（用户、学习进度、社区、推荐状态）
- **路由**：React Router DOM v6
- **图标库**：lucide-react
- **图表**：自定义 SVG 图表（周学习时长柱状图）
- **数据存储**：
  - 课程、单元、练习题等静态内容使用 TypeScript mock 数据
  - 用户、进度、帖子、成就等动态数据使用 `localStorage` 持久化
- **后端/数据库**：无（如需接入真实后端，可替换 Zustand 中的 localStorage 逻辑为 API 调用层）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 首页（Hero + 学习概览 + 推荐） |
| `/courses` | 课程中心，按语言/等级筛选 |
| `/course/:courseId` | 课程详情与单元列表 |
| `/lesson/:lessonId` | 单元学习入口，可跳转至各练习 |
| `/practice/vocab/:lessonId` | 单词记忆闪卡 |
| `/practice/grammar/:lessonId` | 语法练习 |
| `/practice/speaking/:lessonId` | 口语跟读 |
| `/practice/listening/:lessonId` | 听力训练 |
| `/dashboard` | 学习进度仪表盘 |
| `/recommend` | 个性化学习路径推荐 |
| `/login` | 登录页 |
| `/register` | 注册页 |
| `/community` | 社区帖子流 |
| `/profile` | 个人中心与成就墙 |

## 4. API 定义

本项目无真实后端 API，所有数据交互通过 Zustand store + localStorage 完成。以下为关键 TypeScript 类型约定，用于替代接口契约。

```typescript
// 用户
interface User {
  id: string;
  username: string;
  email: string;
  token: string;
  targetLangs: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
}

// 课程
interface Course {
  id: string;
  lang: 'en' | 'ja' | 'ko';
  title: string;
  level: string;
  description: string;
  unitCount: number;
  image: string;
}

// 单元
interface Lesson {
  id: string;
  courseId: string;
  order: number;
  title: string;
  duration: number; // 分钟
}

// 练习
interface Exercise {
  id: string;
  lessonId: string;
  type: 'vocab' | 'grammar' | 'speaking' | 'listening';
  question: string;
  options?: string[];
  answer: string | string[];
  explanation?: string;
}

// 学习进度
interface Progress {
  userId: string;
  completedLessons: string[];
  exerciseResults: {
    exerciseId: string;
    correct: boolean;
    timestamp: number;
  }[];
  weeklyMinutes: number[]; // 最近 7 天，每天学习分钟数
  streakDays: number;
  lastStudyDate: string;
}

// 社区帖子
interface Post {
  id: string;
  authorId: string;
  authorName: string;
  topic: string;
  content: string;
  likes: number;
  comments: Comment[];
  createdAt: number;
}

interface Comment {
  id: string;
  authorName: string;
  content: string;
  createdAt: number;
}

// 成就
interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: string;
}
```

## 5. 服务端架构图

本项目无服务端，略。

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    USER ||--o{ PROGRESS : has
    USER ||--o{ POST : writes
    USER ||--o{ USER_ACHIEVEMENT : unlocks
    COURSE ||--|{ LESSON : contains
    LESSON ||--|{ EXERCISE : contains
    POST ||--o{ COMMENT : has
    ACHIEVEMENT ||--o{ USER_ACHIEVEMENT : awarded_to

    USER {
        string id PK
        string username
        string email
        string token
        string targetLangs
        string level
    }

    COURSE {
        string id PK
        string lang
        string title
        string level
        string description
        number unitCount
        string image
    }

    LESSON {
        string id PK
        string courseId FK
        number order
        string title
        number duration
    }

    EXERCISE {
        string id PK
        string lessonId FK
        string type
        string question
        string options
        string answer
        string explanation
    }

    PROGRESS {
        string userId PK,FK
        string completedLessons
        string exerciseResults
        string weeklyMinutes
        number streakDays
        string lastStudyDate
    }

    POST {
        string id PK
        string authorId FK
        string authorName
        string topic
        string content
        number likes
        string comments
        number createdAt
    }

    COMMENT {
        string id PK
        string postId FK
        string authorName
        string content
        number createdAt
    }

    ACHIEVEMENT {
        string id PK
        string title
        string description
        string icon
        string condition
    }

    USER_ACHIEVEMENT {
        string userId FK
        string achievementId FK
        number unlockedAt
    }
```

### 6.2 数据定义说明

由于项目采用浏览器端 `localStorage` 与 mock JSON，不创建关系型数据库表。各实体以 JSON 形式存储在以下 `localStorage` key 中：

| Key | 说明 |
|-----|------|
| `lingua_user` | 当前登录用户信息 |
| `lingua_progress` | 当前用户学习进度 |
| `lingua_posts` | 社区帖子列表 |
| `lingua_user_achievements` | 用户已解锁成就 ID 列表 |

mock 数据（课程、单元、练习题、成就定义）以 TypeScript 模块形式置于 `src/data/` 目录，随应用打包加载。
