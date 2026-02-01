import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import SEO from "@/components/SEO";

// Mock vite-react-ssg
vi.mock("vite-react-ssg", () => ({
  Head: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// Mock hooks
vi.mock("@/hooks/useCurrentLang", () => ({
  useCurrentLang: () => ({
    lang: "fr",
  }),
}));

// Mock utils
vi.mock("@/utils/seoUtils", () => ({
  getHreflangs: () => [],
  getMetaTags: () => [{ property: "og:title", content: "Test Title" }],
  getJsonLdTaxi: () => null,
  getJsonLdOrganization: () => null,
  getJsonLdBreadcrumb: () => null,
  getJsonLdFAQ: () => null,
}));

// Mock getSiteMetadata
vi.mock("@/hooks/get-site-metadata", () => ({
  getSiteMetadata: () => ({
    title: "Site Title",
    description: "Site Desc",
    siteUrl: "https://example.com",
    image: "/img.jpg",
  }),
}));

describe("SEO", () => {
  it("should render meta tags", () => {
    // Since we mocked Head to just render children, we can check if children are rendered
    // But meta tags are void elements, so they don't have text content.
    // We can check if the mock getMetaTags was called or if we can find the elements in the container (if rendered)
    // However, Head usually portals or modifies document.head.
    // In our mock, it renders in place.
    const { container } = render(<SEO title="Page Title" />);
    // Check for title
    expect(
      container.querySelector("title") || document.querySelector("title"),
    ).toHaveTextContent("Page Title");
  });
});
