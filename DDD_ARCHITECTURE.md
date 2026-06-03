# DDD Architecture Implementation Guide

## Overview

This codebase has been refactored to follow **Domain-Driven Design (DDD)** principles. The architecture separates concerns into distinct layers and domains.

## Architecture Layers

### 1. **Domain Layer** (`src/domains/`)
Contains pure business logic with no external dependencies. Split into bounded contexts:

- **Project Domain**: Manages projects and their metadata
  - Entities: `Project`
  - Value Objects: `ProjectSlug`, `ProjectTag`, `ProjectImage`
  - Services: `ProjectService`
  - Repository Interface: `IProjectRepository`

- **Service Domain**: Manages service offerings
  - Entities: `ServiceOffering`
  - Services: `ServiceService`
  - Repository Interface: `IServiceRepository`

- **Navigation Domain**: Manages navigation structure
  - Entities: `NavigationLink`
  - Repository Interface: `INavigationRepository`

- **Portfolio Domain**: Orchestrates multiple domains
  - Service: `PortfolioService`

- **Shared Domain**: Cross-cutting value objects
  - Value Objects: `Url`

### 2. **Application Layer** (`src/application/`)
Coordinates domain logic for specific use cases:

- **Use Cases**:
  - `ListProjectsUseCase`: Retrieve all or filtered projects
  - `GetProjectUseCase`: Retrieve a single project by slug

- **DTOs**: Data Transfer Objects for serialization
  - `ProjectDTO`: Serializable project format

- **Bootstrap**: Service initialization

### 3. **Infrastructure Layer** (`src/infrastructure/`)
Implements data access and external concerns:

- **Repositories**:
  - `InMemoryProjectRepository`: In-memory project data
  - `InMemoryServiceRepository`: In-memory service data
  - `InMemoryNavigationRepository`: In-memory navigation data

- **Data Provider**: Dependency injection container
- **Seed Data**: Initial data fixtures

### 4. **Presentation Layer** (`src/presentation/`)
React components and hooks for UI:

- **Hooks**: `useDDD` hook exports for accessing services in components

## Usage Examples

### In React Components

```tsx
"use client";

import { useProjects, useProject } from "@/src/presentation/hooks/useDDD";

export default function ProjectsPage() {
  // Get all projects
  const projects = useProjects();

  // Get filtered projects
  const photographyProjects = useProjects("Photography");

  return (
    <div>
      {projects.map((project) => (
        <div key={project.slug}>
          <h2>{project.name}</h2>
          <p>{project.caption}</p>
        </div>
      ))}
    </div>
  );
}
```

### Get Single Project

```tsx
"use client";

import { useProject } from "@/src/presentation/hooks/useDDD";

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = useProject(params.slug);

  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <div>
      <h1>{project.name}</h1>
      <p>{project.description}</p>
      <img src={project.images[0]} alt={project.name} />
    </div>
  );
}
```

### Access Navigation

```tsx
"use client";

import { useNavigation } from "@/src/presentation/hooks/useDDD";

export default function Navbar() {
  const { links, socials } = useNavigation();

  return (
    <nav>
      <ul>
        {links.map((link) => (
          <li key={link.getPath()}>
            <a href={link.getPath()}>{link.getName()}</a>
          </li>
        ))}
      </ul>
      <div>
        {socials.map((social) => (
          <a key={social.getPath()} href={social.getPath()}>
            {social.getName()}
          </a>
        ))}
      </div>
    </nav>
  );
}
```

## Key DDD Concepts

### Value Objects
Immutable objects that represent a concept with no identity:
- `ProjectSlug`: Unique project identifier with validation
- `ProjectTag`: Project classification tag
- `ProjectImage`: Image path with validation
- `Url`: URL validation and handling

### Entities
Objects with unique identity and lifecycle:
- `Project`: Core business entity with business logic methods
- `ServiceOffering`: Service offering entity
- `NavigationLink`: Navigation link entity

### Domain Services
Contain business logic that doesn't belong to a single entity:
- `ProjectService`: Project queries and operations
- `ServiceService`: Service operations
- `PortfolioService`: Cross-domain orchestration

### Repositories
Abstract data access:
- Implement `IProjectRepository`, `IServiceRepository`, etc.
- Current implementation: In-memory repositories
- Can be swapped for database implementations

### Use Cases
Application services representing user workflows:
- `ListProjectsUseCase`: Get projects
- `GetProjectUseCase`: Get single project

## Data Flow

```
React Component
       ↓
useDDD Hook
       ↓
Use Case (ListProjectsUseCase)
       ↓
Domain Service (ProjectService)
       ↓
Repository (InMemoryProjectRepository)
       ↓
Domain Entity (Project)
       ↓
Presentation (ProjectDTO)
```

## Adding New Features

### Example: Add a "Featured Projects" Feature

1. **Add domain method** in `Project.ts`:
```typescript
isFeatured(): boolean {
  return this.tag.getValue() === "Featured";
}
```

2. **Add service method** in `ProjectService.ts`:
```typescript
getFeaturedProjects(): Project[] {
  return this.repository.findAll().filter(p => p.isFeatured());
}
```

3. **Create use case** in `application/use-cases/GetFeaturedProjectsUseCase.ts`:
```typescript
export class GetFeaturedProjectsUseCase {
  constructor(private projectService: ProjectService) {}
  execute(): ProjectDTO[] {
    return this.projectService.getFeaturedProjects()
      .map(p => ProjectDTOMapper.toPersistence(p));
  }
}
```

4. **Add hook** in `presentation/hooks/useDDD.ts`:
```typescript
export function useFeaturedProjects(): ProjectDTO[] {
  const useCase = useMemo(
    () => new GetFeaturedProjectsUseCase(projectService),
    [projectService]
  );
  return useMemo(() => useCase.execute(), [useCase]);
}
```

5. **Use in component**:
```tsx
const featuredProjects = useFeaturedProjects();
```

## Migration from Old Structure

Old structure files can be migrated gradually:

- `app/utils/data.ts` → `src/infrastructure/data/seed.ts` ✅ Done
- `app/utils/interface.ts` → `src/application/dto/ProjectDTO.ts` ✅ Done
- `app/components/` → `src/presentation/components/` (gradual)
- `app/sections/` → `src/presentation/sections/` (gradual)

## Benefits

✅ **Testability**: Pure domain logic without dependencies  
✅ **Maintainability**: Clear separation of concerns  
✅ **Scalability**: Easy to add new domains and features  
✅ **Flexibility**: Repositories can be swapped for different implementations  
✅ **Reusability**: Services can be used in different UIs (web, mobile, CLI)  
✅ **Business Focus**: Domain entities capture business rules  

## File Structure Summary

```
src/
├── domains/                  # Pure business logic
│   ├── project/             # Project bounded context
│   ├── service/             # Service bounded context
│   ├── navigation/          # Navigation bounded context
│   ├── portfolio/           # Portfolio orchestration
│   └── shared/              # Cross-cutting concerns
├── application/             # Use cases & DTOs
├── infrastructure/          # Data access & external services
├── presentation/            # React hooks & UI integration
└── app/                     # Next.js pages (uses DDD services)
```

## Next Steps

1. Gradually migrate React components to use `useDDD` hooks
2. Add more use cases as features are needed
3. Implement database repositories when needed (replace in-memory)
4. Add domain events for complex workflows
5. Consider adding a service locator or DI container pattern
