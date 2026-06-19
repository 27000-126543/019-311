## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端侧边栏"]
        UI["侧边栏UI层"]
        NLP["NLP识别引擎（本地）"]
        Store["状态管理"]
    end

    subgraph DataLayer["数据层"]
        MockAPI["Mock数据服务"]
        CompanyDB["公司信息Mock库"]
        SentimentDB["舆情Mock库"]
        AnnouncementDB["公告Mock库"]
        SourceDB["同源追溯Mock库"]
    end

    UI --> Store
    NLP --> Store
    Store --> MockAPI
    MockAPI --> CompanyDB
    MockAPI --> SentimentDB
    MockAPI --> AnnouncementDB
    MockAPI --> SourceDB
```

## 2. 技术说明

- 前端：React@18 + TailwindCSS@3 + Vite
- 初始化工具：Vite (react-ts 模板)
- 后端：无（纯前端 + Mock数据）
- 数据库：无（使用本地Mock数据模拟）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 侧边栏主面板（含智能识别、舆情概览、功能入口） |

单页面应用，通过状态切换在主面板和三个功能面板间切换，无需多路由。

## 4. API 定义（Mock数据接口）

### 4.1 公司识别接口

```typescript
interface IdentifiedCompany {
  name: string;
  stockCode: string;
  exchange: string;
  industry: string;
}

interface DisputeWord {
  word: string;
  category: "speculation" | "negative" | "unverified";
  count: number;
}

interface IdentifyResult {
  companies: IdentifiedCompany[];
  disputeWords: DisputeWord[];
}
```

### 4.2 舆情概览接口

```typescript
interface SentimentOverview {
  company: string;
  heatTrend: { date: string; score: number }[];
  topSentiments: {
    title: string;
    source: string;
    sentiment: "positive" | "neutral" | "negative";
    date: string;
  }[];
}
```

### 4.3 同源追溯接口

```typescript
interface SourceTrace {
  id: string;
  title: string;
  channel: string;
  channelIcon: string;
  publishTime: string;
  isOriginal: boolean;
  similarity: number;
  isRepost: boolean;
  children: SourceTrace[];
}
```

### 4.4 公告对照接口

```typescript
interface AnnouncementMatch {
  id: string;
  type: "company_announcement" | "regulatory_inquiry" | "interactive_reply";
  title: string;
  date: string;
  summary: string;
  matchScore: number;
  matchedClaims: {
    articleClaim: string;
    officialStatement: string;
    consistent: boolean;
  }[];
}
```

### 4.5 措辞风险提示接口

```typescript
interface WordingRisk {
  originalWord: string;
  riskLevel: "high" | "medium" | "low";
  suggestions: string[];
  reason: string;
  position: {
    start: number;
    end: number;
  };
}
```

## 5. 服务器架构

不适用（纯前端项目，无后端服务）

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    "公司" {
        string name
        string stock_code
        string exchange
        string industry
    }
    "舆情" {
        string company_code
        string title
        string source
        string sentiment
        string date
        number heat_score
    }
    "同源记录" {
        string title
        string channel
        string publish_time
        boolean is_original
        number similarity
        boolean is_repost
        string parent_id
    }
    "公告" {
        string company_code
        string type
        string title
        string date
        string summary
    }
    "风险词库" {
        string word
        string category
        string risk_level
        string suggestions
        string reason
    }
    "公司" ||--o{ "舆情" : "has"
    "公司" ||--o{ "公告" : "has"
    "同源记录" ||--o{ "同源记录" : "children"
```

### 6.2 数据定义语言

项目使用 Mock 数据，存储在前端 TypeScript 文件中，无需数据库 DDL。Mock数据包含：
- 5家模拟上市公司信息
- 每家公司7天舆情数据（约20条）
- 每家公司3-5条公告/问询/互动回复
- 15-20条同源追溯记录
- 30+风险词库及替换建议
