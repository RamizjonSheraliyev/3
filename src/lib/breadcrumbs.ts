import { MOCK_PROVIDERS } from "@/lib/mock-providers";

export type Crumb = { label: string; href?: string };

const a = "/admin";

export function breadcrumbsForPath(pathname: string): Crumb[] {
  const base: Crumb[] = [{ label: "Dashboard", href: `${a}/dashboard` }];
  const parts = pathname.replace(/^\//, "").split("/").filter(Boolean);

  if (parts[0] !== "admin") {
    return base;
  }

  const section = parts[1];
  const sub = parts.slice(2);

  if (!section || section === "dashboard") {
    return base;
  }

  if (section === "users") {
    if (sub[0] === "add") {
      return [...base, { label: "Users", href: `${a}/users` }, { label: "Add User" }];
    }
    if (sub[0] === "roles") {
      return [...base, { label: "Users", href: `${a}/users` }, { label: "User Roles" }];
    }
    if (sub[0] === "permissions") {
      return [...base, { label: "Users", href: `${a}/users` }, { label: "Permissions" }];
    }
    return [...base, { label: "Users" }, { label: "All Users" }];
  }

  if (section === "bookings") {
    if (sub[0] === "calendar") {
      return [
        ...base,
        { label: "Bookings", href: `${a}/bookings` },
        { label: "Calendar" },
      ];
    }
    return [...base, { label: "Bookings", href: `${a}/bookings` }, { label: "All Bookings" }];
  }

  if (section === "reviews") {
    if (sub[0] === "reported") {
      return [
        ...base,
        { label: "Reviews", href: `${a}/reviews` },
        { label: "Reported Reviews" },
      ];
    }
    return [...base, { label: "Reviews", href: `${a}/reviews` }, { label: "All Reviews" }];
  }

  if (section === "categories") {
    if (sub[0] === "add") {
      return [
        ...base,
        { label: "Categories", href: `${a}/categories` },
        { label: "Add Category" },
      ];
    }
    if (sub[0] === "requests") {
      return [
        ...base,
        { label: "Categories", href: `${a}/categories` },
        { label: "Category Requests" },
      ];
    }
    return [...base, { label: "Categories", href: `${a}/categories` }, { label: "All Categories" }];
  }

  if (section === "destinations") {
    if (sub[0] === "add") {
      return [
        ...base,
        { label: "Destinations", href: `${a}/destinations` },
        { label: "Add Destination" },
      ];
    }
    if (sub[0] === "requests") {
      return [
        ...base,
        { label: "Destinations", href: `${a}/destinations` },
        { label: "Destination Requests" },
      ];
    }
    return [
      ...base,
      { label: "Destinations", href: `${a}/destinations` },
      { label: "All Destinations" },
    ];
  }

  if (section === "providers") {
    if (sub[0] === "add") {
      return [
        ...base,
        { label: "Providers", href: `${a}/providers` },
        { label: "Add Provider" },
      ];
    }
    const id = sub[0];
    if (id && id !== "add" && sub[1] === "business") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [
        ...base,
        { label: "Providers", href: `${a}/providers` },
        { label: "All Providers", href: `${a}/providers` },
        { label: name, href: `${a}/providers/${id}` },
        { label: "Business Information" },
      ];
    }
    if (id && id !== "add" && sub[1] === "contacts") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [
        ...base,
        { label: "Providers", href: `${a}/providers` },
        { label: "All Providers", href: `${a}/providers` },
        { label: name, href: `${a}/providers/${id}` },
        { label: "Contacts & Verification" },
      ];
    }
    if (id && id !== "add" && sub[1] === "listings") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [
        ...base,
        { label: "Providers", href: `${a}/providers` },
        { label: "All Providers", href: `${a}/providers` },
        { label: name, href: `${a}/providers/${id}` },
        { label: "Manage Listings" },
      ];
    }
    if (id && id !== "add" && sub[1] === "reviews") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [
        ...base,
        { label: "Providers", href: `${a}/providers` },
        { label: "All Providers", href: `${a}/providers` },
        { label: name, href: `${a}/providers/${id}` },
        { label: "Manage Reviews" },
      ];
    }
    if (id && id !== "add" && sub[1] === "bookings") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [
        ...base,
        { label: "Providers", href: `${a}/providers` },
        { label: "All Providers", href: `${a}/providers` },
        { label: name, href: `${a}/providers/${id}` },
        { label: "Manage Bookings" },
      ];
    }
    if (id && id !== "add") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [
        ...base,
        { label: "Providers", href: `${a}/providers` },
        { label: "All Providers", href: `${a}/providers` },
        { label: name },
      ];
    }
    return [...base, { label: "Providers" }, { label: "All Providers" }];
  }

  const labels: Record<string, string> = {
    bookings: "Bookings",
    listings: "Listings",
    categories: "Categories",
    destinations: "Destinations",
    coupons: "Coupons & Promotions",
    pages: "Pages",
    blog: "Blog",
    notifications: "Notifications",
    reports: "Reports & Analytics",
    system: "System Management",
  };

  return [...base, { label: labels[section] ?? section }];
}
