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
    if (sub[0] === "add") return [...base, { label: "Users", href: `${a}/users` }, { label: "Add User" }];
    if (sub[0] === "roles") return [...base, { label: "Users", href: `${a}/users` }, { label: "User Roles" }];
    if (sub[0] === "permissions") return [...base, { label: "Users", href: `${a}/users` }, { label: "Permissions" }];
    return [...base, { label: "Users" }, { label: "All Users" }];
  }

  if (section === "bookings") {
    if (sub[0] === "calendar") return [...base, { label: "Bookings", href: `${a}/bookings` }, { label: "Calendar" }];
    return [...base, { label: "Bookings", href: `${a}/bookings` }, { label: "All Bookings" }];
  }

  if (section === "reviews") {
    if (sub[0] === "reported") return [...base, { label: "Reviews", href: `${a}/reviews` }, { label: "Reported Reviews" }];
    return [...base, { label: "Reviews", href: `${a}/reviews` }, { label: "All Reviews" }];
  }

  if (section === "categories") {
    if (sub[0] === "add") return [...base, { label: "Categories", href: `${a}/categories` }, { label: "Add Category" }];
    if (sub[0] === "requests") return [...base, { label: "Categories", href: `${a}/categories` }, { label: "Category Requests" }];
    return [...base, { label: "Categories", href: `${a}/categories` }, { label: "All Categories" }];
  }

  if (section === "destinations") {
    if (sub[0] === "add") return [...base, { label: "Destinations", href: `${a}/destinations` }, { label: "Add Destination" }];
    if (sub[0] === "requests") return [...base, { label: "Destinations", href: `${a}/destinations` }, { label: "Destination Requests" }];
    return [...base, { label: "Destinations", href: `${a}/destinations` }, { label: "All Destinations" }];
  }

  if (section === "providers") {
    if (sub[0] === "add") return [...base, { label: "Providers", href: `${a}/providers` }, { label: "Add Provider" }];
    const id = sub[0];
    if (id && id !== "add" && sub[1] === "business") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [...base, { label: "Providers", href: `${a}/providers` }, { label: "All Providers", href: `${a}/providers` }, { label: name, href: `${a}/providers/${id}` }, { label: "Business Information" }];
    }
    if (id && id !== "add" && sub[1] === "contacts") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [...base, { label: "Providers", href: `${a}/providers` }, { label: "All Providers", href: `${a}/providers` }, { label: name, href: `${a}/providers/${id}` }, { label: "Contacts & Verification" }];
    }
    if (id && id !== "add" && sub[1] === "listings") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [...base, { label: "Providers", href: `${a}/providers` }, { label: "All Providers", href: `${a}/providers` }, { label: name, href: `${a}/providers/${id}` }, { label: "Manage Listings" }];
    }
    if (id && id !== "add" && sub[1] === "reviews") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [...base, { label: "Providers", href: `${a}/providers` }, { label: "All Providers", href: `${a}/providers` }, { label: name, href: `${a}/providers/${id}` }, { label: "Manage Reviews" }];
    }
    if (id && id !== "add" && sub[1] === "bookings") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [...base, { label: "Providers", href: `${a}/providers` }, { label: "All Providers", href: `${a}/providers` }, { label: name, href: `${a}/providers/${id}` }, { label: "Manage Bookings" }];
    }
    if (id && id !== "add") {
      const row = MOCK_PROVIDERS.find((p) => p.id === id);
      const name = row?.name ?? "Provider";
      return [...base, { label: "Providers", href: `${a}/providers` }, { label: "All Providers", href: `${a}/providers` }, { label: name }];
    }
    return [...base, { label: "Providers" }, { label: "All Providers" }];
  }
  if (section === "blog") {
  if (sub[0] === "add") {
    return [...base, { label: "Blog", href: `${a}/blog` }, { label: "Add New Post" }];
  }
  if (sub[0] === "categories") {
    if (sub[1] === "add") {
      return [
        ...base,
        { label: "Blog", href: `${a}/blog` },
        { label: "Categories", href: `${a}/blog/categories` },
        { label: "Add Category" },
      ];
    }
    return [...base, { label: "Blog", href: `${a}/blog` }, { label: "Categories" }];
  }
  if (sub[0] === "tags") {
    if (sub[1] === "add") {
      return [
        ...base,
        { label: "Blog", href: `${a}/blog` },
        { label: "Tags", href: `${a}/blog/tags` },
        { label: "Add New Tag" },
      ];
    }
    return [...base, { label: "Blog", href: `${a}/blog` }, { label: "Tags" }];
  }
  return [...base, { label: "Blog", href: `${a}/blog` }, { label: "All Posts" }];
}

  if (section === "pages") {
    if (sub[0] === "add") return [...base, { label: "Pages", href: `${a}/pages` }, { label: "Add New Page" }];
    if (sub[0] === "categories") return [...base, { label: "Pages", href: `${a}/pages` }, { label: "Page Categories" }];
    return [...base, { label: "Pages", href: `${a}/pages` }, { label: "All Pages" }];
  }
  if (section === "coupons") {
  if (sub[0] === "add") {
    return [...base, { label: "Coupons & Promotions", href: `${a}/coupons` }, { label: "Add Coupon" }];
  }
  if (sub[0] === "promotions") {
    return [...base, { label: "Coupons & Promotions", href: `${a}/coupons` }, { label: "Promotions" }, { label: "Create Promotion" }];
  }
  if (sub[0] === "promotion-types") {
    if (sub[1] === "add") {
      return [
        ...base,
        { label: "Coupons & Promotions", href: `${a}/coupons` },
        { label: "Promotion Types", href: `${a}/coupons/promotion-types` },
        { label: "Add Promotion Type" },
      ];
    }
    return [...base, { label: "Coupons & Promotions", href: `${a}/coupons` }, { label: "Promotion Types" }];
  }
  if (sub[0] === "usage-analytics") {
    return [...base, { label: "Coupons & Promotions", href: `${a}/coupons` }, { label: "Usage Analytics" }];
  }
  return [...base, { label: "Coupons & Promotions", href: `${a}/coupons` }, { label: "All Coupons" }];
}
if (section === "advertising") {
  if (sub[0] === "providers") {
    return [...base, { label: "Advertising", href: `${a}/advertising` }, { label: "Providers" }];
  }
  if (sub[0] === "ads") {
    if (sub[1] === "add") {
      return [
        ...base,
        { label: "Advertising", href: `${a}/advertising` },
        { label: "Ads", href: `${a}/advertising/ads` },
        { label: "Add New" },
      ];
    }
    return [...base, { label: "Advertising", href: `${a}/advertising` }, { label: "Ads" }];
  }
  if (sub[0] === "placements") {
    return [...base, { label: "Advertising", href: `${a}/advertising` }, { label: "Ad Placements" }];
  }
  if (sub[0] === "reports") {
    return [...base, { label: "Advertising", href: `${a}/advertising` }, { label: "Reports" }];
  }
  return [...base, { label: "Advertising", href: `${a}/advertising` }, { label: "Overview" }];
}
if (section === "settings") {
  const titles: Record<string, string> = { email: "Email Settings", language: "Language Settings", seo: "SEO Settings", security: "Security Settings" };
  if (sub[0] && titles[sub[0]]) {
    return [...base, { label: "Settings", href: `${a}/settings` }, { label: titles[sub[0]] }];
  }
  return [...base, { label: "Settings", href: `${a}/settings` }, { label: "General Settings" }];
}
if (section === "subscriptions") {
  if (sub[0] === "providers") return [...base, { label: "Subscriptions", href: `${a}/subscriptions` }, { label: "Providers" }];
  if (sub[0] === "plans") {
    if (sub[1] === "create") {
      return [
        ...base,
        { label: "Subscriptions", href: `${a}/subscriptions` },
        { label: "Plans & Packages", href: `${a}/subscriptions/plans` },
        { label: "Create New Plan" },
      ];
    }
    return [...base, { label: "Subscriptions", href: `${a}/subscriptions` }, { label: "Plans & Packages" }];
  }
  if (sub[0] === "subscribers") return [...base, { label: "Subscriptions", href: `${a}/subscriptions` }, { label: "Subscribers" }];
  if (sub[0] === "transactions") return [...base, { label: "Subscriptions", href: `${a}/subscriptions` }, { label: "Transactions" }];
  return [...base, { label: "Subscriptions", href: `${a}/subscriptions` }, { label: "Overview" }];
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