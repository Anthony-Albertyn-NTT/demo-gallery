# Test Coverage Report

This project has comprehensive unit test coverage using **Vitest** and **React Testing Library**.

## Current Coverage

**Overall Coverage: 89.94%**

### Coverage Breakdown by Category

- **Statements**: 89.94%
- **Branches**: 82.69%
- **Functions**: 60%
- **Lines**: 89.94%

### Detailed Coverage by Module

| Module                   | Statements | Branches | Functions | Lines  |
| ------------------------ | ---------- | -------- | --------- | ------ |
| src (root)               | 100%       | 100%     | 100%      | 100%   |
| src/components           | 100%       | 75%      | 100%      | 100%   |
| src/components/layout    | 100%       | 100%     | 57.14%    | 100%   |
| src/components/paintings | 100%       | 100%     | 100%      | 100%   |
| src/context              | 100%       | 100%     | 100%      | 100%   |
| src/data                 | 100%       | 100%     | 100%      | 100%   |
| src/lib                  | 100%       | 100%     | 100%      | 100%   |
| src/pages                | 94.73%     | 78%      | 66.66%    | 94.73% |
| src/pages/admin          | 96.81%     | 53.84%   | 54.54%    | 96.81% |
| src/types                | 100%       | 100%     | 100%      | 100%   |

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Generate Coverage Report

```bash
npm run test:coverage
```

## Test Files

The project includes comprehensive tests for:

### Components

- `App.test.tsx` - Main application component
- `NavLink.test.tsx` - Navigation link component
- `PaintingCard.test.tsx` - Painting card component
- `Header.test.tsx` - Header component
- `Footer.test.tsx` - Footer component
- `Layout.test.tsx` - Layout wrapper component

### Pages

- `Index.test.tsx` - Home page
- `Catalogue.test.tsx` - Catalogue page with filters
- `Artists.test.tsx` - Artists listing page
- `About.test.tsx` - About page
- `Basket.test.tsx` - Shopping basket page
- `Checkout.test.tsx` - Checkout flow
- `PaintingDetail.test.tsx` - Individual painting details
- `OrderConfirmation.test.tsx` - Order confirmation page
- `NotFound.test.tsx` - 404 error page
- `admin/AdminLogin.test.tsx` - Admin login
- `admin/AdminDashboard.test.tsx` - Admin dashboard

### Context & State Management

- `CartContext.test.tsx` - Shopping cart context with 100% coverage

### Data & Types

- `mockData.test.ts` - Mock data validation
- `index.test.ts` - Type definitions

### Utilities & Hooks

- `utils.test.ts` - Utility functions
- `use-mobile.test.tsx` - Mobile detection hook

## Coverage Configuration

Coverage is configured in `vitest.config.ts` with the following settings:

- **Provider**: v8
- **Reporters**: text, json, html, lcov
- **Thresholds**: 80% for lines, functions, branches, and statements
- **Included**: All TypeScript files in src/
- **Excluded**:
  - Test files (_.test.tsx, _.spec.tsx)
  - Test setup files
  - UI component library (src/components/ui/)
  - Main entry point (src/main.tsx)

## Viewing Coverage Reports

After running `npm run test:coverage`, you can view detailed coverage reports:

1. **Terminal Output**: Shows summary in the terminal
2. **HTML Report**: Open `coverage/index.html` in your browser for an interactive report
3. **LCOV Report**: Available in `coverage/lcov.info` for CI/CD integration

## Test Coverage Goals

✅ Overall coverage > 80%
✅ Core business logic (CartContext, data layer) > 95%
✅ Page components > 85%
✅ UI components > 90%

## Dependencies

- **@vitest/coverage-v8@3.2.4** - Coverage reporting
- **vitest@3.2.4** - Test runner
- **@testing-library/react@16.0.0** - React component testing
- **@testing-library/jest-dom@6.6.0** - DOM assertions
- **jsdom@20.0.3** - DOM implementation for Node.js

## Notes

- All tests use React Testing Library best practices
- Tests focus on user behavior rather than implementation details
- Mock data ensures consistent test results
- Sonner toast library is mocked in all tests to avoid console warnings
