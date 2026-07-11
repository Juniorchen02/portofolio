import { AlertTriangle, ExternalLink, Github, Globe, Layers, X } from "lucide-react";
import { useEffect, useState } from "react";

const projects = [
    {
    title: "NexaERP - Motorcycle Spare Parts ERP",
    description:
        "A modern ERP system built for Indonesian motorcycle spare parts businesses. Features a fully restructured product-variation architecture where every catalog item is treated as a parent product with one or more transactable SKUs, complete with automated price cascading, OEM number integrity checks, and soft-delete history preservation.",
    image: "/assets/projects/nexaerp/dashboard_workspace.png",
    screenshots: [
        "/assets/projects/nexaerp/login.png",
        "/assets/projects/nexaerp/dashboard_global.png",
        "/assets/projects/nexaerp/products.png",
        "/assets/projects/nexaerp/add_products.png",
        "/assets/projects/nexaerp/dashboard_workspace.png",
        "/assets/projects/nexaerp/add_adj.png",
        "/assets/projects/nexaerp/add_transfer.png",
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "Zustand", "Shadcn UI", "PostgreSQL"],
    liveUrl: "https://nexa-erp-omega.vercel.app/",
    githubUrl: "#",
    category: "Full-Stack Engineering",
    features: [
        "Product Variations: Parent/SKU architecture where every product guarantees at least one transactable variation row, enforced at the database level",
        "Automated Price Sync: Variation prices derive automatically from base selling price + add-on via Postgres triggers, cascading instantly when the base price changes",
        "OEM Number Integrity: Server-validated SKU codes with active/retired conflict detection — retired codes are permanently reserved to protect transaction history",
        "Status Cascade Rules: Parent-level status and web-visibility changes cascade to all child variations, with independent re-activation control per SKU",
        "Grouped Catalog Views: Expandable table, list, and grid layouts sharing a single variation-row component for consistent UX across the app",
        "Size Variation Templates: Reusable size/pricing templates that apply to any product in seconds, with delta-based price conversion",
    ]
},
    {
        title: "JunStore - Modern E-Commerce SaaS",
        description:
            "A high-performance e-commerce platform designed with a Dark Glassmorphism aesthetic. Focused on a fast and elegant shopping experience, it includes persistent shopping cart management, product search, and dynamic category filters.",
        image: "/assets/projects/junstore/home.png", // Berdasarkan Screenshot 2026-05-10 215213.png
        screenshots: [
            "/assets/projects/junstore/home.png",      // Screenshot 2026-05-10 215213.png
            "/assets/projects/junstore/featured.png",   // Screenshot 2026-05-10 215245.png
            "/assets/projects/junstore/category.png", // Screenshot 2026-05-10 215316.png
            "/assets/projects/junstore/cart.png",    // Screenshot 2026-05-10 215301.png
            "/assets/projects/junstore/products.png",     // Screenshot 2026-05-10 215230.png
            "/assets/projects/junstore/details.png",
        ],
        tags: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS", "UI/UX"],
        liveUrl: "https://e-commerce-phi-two-17.vercel.app/",
        githubUrl: "#", // Diambil dari logs deployment Anda
        category: "Front-End Web Development",
        features: [
            "Persistent Cart: Shopping cart management using Zustand with real-time quantity update functionality",
            "Dynamic Product Detail: Dynamic product pages with support for color and size selection",
            "Advanced UI/UX: Custom Glassmorphism implementation, skeleton loading for LCP optimization, and fully responsive design",
            "Modular Architecture: Clean folder structure using Next.js App Router for high scalability",
        ]
    },
    {
        title: "Company ERP - Multi-Tenant Ecosystem",
        description:
            "A cloud-based enterprise ERP system that supports a multi-tenant architecture. It enables centralized management for multiple organizations via the Global Dashboard, as well as independent operations at the Workspace level for modules such as Inventory, Sales, Purchasing, and HR.",
        image: "/assets/projects/company_erp/main.png",
        screenshots: [
            "/assets/projects/company_erp/login.png",
            "/assets/projects/company_erp/dashboard.png",
            "/assets/projects/company_erp/inventory.png",
            "/assets/projects/company_erp/purchasing.png",
            "/assets/projects/company_erp/add_purchasing.png",
            "/assets/projects/company_erp/sales.png",
            "/assets/projects/company_erp/hr.png",
            "/assets/projects/company_erp/main.png",
            "/assets/projects/company_erp/organizations.png",
            "/assets/projects/company_erp/users.png",
            "/assets/projects/company_erp/analytics.png",
            "/assets/projects/company_erp/settings.png",
            "/assets/projects/company_erp/profile.png",
        ],
        tags: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
        liveUrl: "https://company-erp-chi.vercel.app/",
        githubUrl: "#",
        category: "Full-Stack Engineering",
        features: [
            "Multi-Role Access: Super Admin (Global) & Admin (Workspace)",
            "Real-time Analytics: Aggregation of revenue and performance data across organizations",
            "Automated Workflow: Sales & Purchase Order management with automatic stock validation",
            "HR System: Tracking of employee data, departments, and active status",
            "Theme Engine: Support for Dark/Light mode with user preference settings"
        ]
    },
    {
        title: "Desk ERP - Web Ecosystem",
        description:
            "Redesign the company's management system from desktop to web. Integrate the Inventory, Sales, and Job Costing modules with a real-time analytics dashboard using Supabase as the relational database backbone.",
        image: "/assets/projects/desk_erp.png",
        tags: ["React", "Vite", "JavaScript", "Supabase", "Zustand", "PostgreSQL"],
        liveUrl: "#",
        githubUrl: "#",
        category: "Full-Stack Engineering",
        reason: "Sensitive enterprise data - needs rebuild with dummy dataset for public demo."
    },
    {
        title: "ERP Desktop Migration (Legacy)",
        description:
            "Legacy ERP system migration project. Redesign the system to use modern web architecture for improved accessibility and functionality.",
        image: "/assets/projects/desk_erp.png",
        tags: ["Electron", "JavaScript", "CSS", "Desktop App", "Supabase", "Zustand"],
        liveUrl: "#",
        githubUrl: "#",
        category: "Full-Stack Engineering",
        reason: "Sensitive enterprise data - needs rebuild with dummy dataset for public demo."
    },
    {
        title: "Save Loan - Internal Finance System",
        description:
            "An employee-only lending and savings platform built from the ground up. It focuses on transaction data security, automated interest calculations, and a clean user interface to streamline financial operations.",
        image: "/assets/projects/saving_loan.png",
        tags: ["React", "JavaScript", "CSS", "Supabase", "Financial Logic"],
        liveUrl: "#",
        githubUrl: "#",
        category: "Full-Stack Engineering",
        reason: "Confidential employee financial data - requires sanitized version."
    },
    {
        title: "RIKO Mobile Ecosystem",
        description:
            "A product catalog app for field teams. Managing the backend migration from Firebase to Supabase for faster and more efficient product image synchronization on Android devices.",
        image: "/assets/projects/mobile_product_catalog/home.jpg",
        tags: ["Flutter", "Dart", "Supabase", "Get State Management"],
        liveUrl: "https://play.google.com/store/apps/details?id=com.rikoparts.android",
        githubUrl: "#",
        category: "Full-Stack Engineering",
        screenshots: [
            "/assets/projects/mobile_product_catalog/home.jpg",
            "/assets/projects/mobile_product_catalog/products.jpg",
            "/assets/projects/mobile_product_catalog/category.jpg",
            "/assets/projects/mobile_product_catalog/details.jpg",
            "/assets/projects/mobile_product_catalog/last_search.jpg",
            "/assets/projects/mobile_product_catalog/search.jpg",
        ],
    },
    {
        title: "RIKO Product Gallery Web",
        description:
            "A high-performance product gallery portal designed to provide customers and sales representatives with quick, real-time access to thousands of motorcycle parts SKUs.",
        image: "/assets/projects/product_gallery_web/home.png",
        tags: ["React", "JavaScript", "CSS", "Supabase", "Cloud Storage"],
        liveUrl: "https://www.rikoparts.co.id/",
        githubUrl: "#",
        category: "Full-Stack Engineering",
        screenshots: [
            "/assets/projects/product_gallery_web/home.png",
            "/assets/projects/product_gallery_web/populer.png",
            "/assets/projects/product_gallery_web/other_products.png",
            "/assets/projects/product_gallery_web/products.png",
            "/assets/projects/product_gallery_web/searching.png",
            "/assets/projects/product_gallery_web/details.png",
            "/assets/projects/product_gallery_web/images.png",
        ],
    },
    {
        title: "Web Equality - Product Mapping System",
        description:
            "A product mapping system for efficient equality mapping between product SKUs. Integrated with Algolia for instant product search and Firebase for real-time data management.",
        image: "/assets/projects/web_equality/equal.png",
        screenshots: [
            "/assets/projects/web_equality/activity.png",
            "/assets/projects/web_equality/equal.png",
            "/assets/projects/web_equality/add_equal.png",
            "/assets/projects/web_equality/sales.png"
        ],
        tags: ["React", "Algolia", "Firebase", "Node.js", "Express"],
        liveUrl: "#",
        githubUrl: "https://github.com/rikosdi01/web_equality",
        category: "Full-Stack Web",
    },
    {
        title: "System Logistic - Web Orders System",
        description:
            "A fully integrated web orders management system for daily operations. Integrated with frontend React and backend Node.js/Express.",
        image: "/assets/projects/web_orders/dashboard.png",
        screenshots: [
            "/assets/projects/web_orders/dashboard.png",
            "/assets/projects/web_orders/dashboard_2.png",
            "/assets/projects/web_orders/orders.png",
            "/assets/projects/web_orders/order_process.png"
        ],
        tags: ["React", "Node.js", "Firebase", "Express", "Vite"],
        liveUrl: "#",
        githubUrl: "https://github.com/rikosdi01/web_orders",
        category: "Full-Stack Web",
    },
    {
        title: "Vision Intelligence & Image Processing Suite",
        description:
            "A collection of research and development tools for image processing and computer vision.",
        image: "/assets/projects/image_processing/convert.png", // Main UI thumbnail
        screenshots: [
            "/assets/projects/image_processing/convert.png",
            "/assets/projects/image_processing/object_detection.png",
            "/assets/projects/image_processing/morphology.png",
            "/assets/projects/image_processing/thresholding.png",
            "/assets/projects/image_processing/results.png"
        ],
        tags: ["Python", "TensorFlow", "OpenCV", "Deep Learning", "Tkinter"],
        liveUrl: "#",
        githubUrl: "https://github.com/rikosdi01/image_processing", // Asumsi nama repo berdasarkan nama folder master
        category: "Artificial Intelligence",
    },
    {
        title: "Cloud Barcode Inventory System",
        description:
            "A cloud-based inventory management system with barcode scanning and synchronization features.",
        image: "/assets/projects/barcode_system/barcode_scan.png",
        screenshots: [
            "/assets/projects/barcode_system/generator_barcode.png",
            "/assets/projects/barcode_system/barcode_scan.png",
            "/assets/projects/barcode_system/barcode_scanned.png",
            "/assets/projects/barcode_system/barcode_saved.png"
        ],
        tags: ["Python", "OpenCV", "Google Sheets API", "ZXing-CPP", "Tkinter"],
        liveUrl: "#",
        githubUrl: "https://github.com/rikosdi01/barcode_scan",
        category: "Cloud & Automation",
    },
    {
        title: "Inventory Management",
        description: "A full-stack inventory management system with Firebase Realtime Database integration. It supports instant data synchronization for warehouse operations, including precise shelf location tracking and a complete CRUD workflow.",
        image: "/assets/projects/inventory_management/main_menu.png", // Gunakan image_ce3e9e.png
        screenshots: [
            "/assets/projects/inventory_management/main_menu.png",    // image_ce3e9e.png
            "/assets/projects/inventory_management/categories.png",   // image_ce4166.png
            "/assets/projects/inventory_management/products.png",    // image_ce415f.png
            "/assets/projects/inventory_management/stocks.png"    // image_ce3eb9.png
        ],
        tags: ["JavaScript", "Firebase", "Realtime DB", "Cloud Integration"],
        liveUrl: "#", // Set ke URL hosting jika nanti sudah di-deploy
        githubUrl: "https://github.com/rikosdi01/inventory_management",
        category: "Full-Stack Web",
    },
    {
        title: "Inventory Management Concept",
        description: "Preliminary research on an inventory management interface for warehouse operations. Focus on designing clean input forms and responsive inventory monitoring tables.",
        image: "/assets/projects/inventory_management_concept/list_products.png", // Gunakan salah satu gambar yang Anda kirim
        screenshots: [
            "/assets/projects/inventory_management_concept/add_products.png",
            "/assets/projects/inventory_management_concept/list_products.png"
        ],
        tags: ["HTML", "CSS", "UI Design", "Early R&D"],
        liveUrl: "#",
        githubUrl: "https://github.com/rikosdi01/inventory_management_concept",
        category: "Experimental UI",
    },
    {
        title: "RikoParts Early Mobile Catalog",
        description: "Digitizing a physical parts catalog into a mobile system. Managing thousands of SKUs with drawer navigation and interactive modals using Flutter.",
        image: "/assets/projects/rikoparts_early_mobile_catalog/products.png", // Image utama/thumbnail
        screenshots: [
            "/assets/projects/rikoparts_early_mobile_catalog/products.png",
            "/assets/projects/rikoparts_early_mobile_catalog/detail_product.png",
            "/assets/projects/rikoparts_early_mobile_catalog/warehouse.png",
            "/assets/projects/rikoparts_early_mobile_catalog/warehouse.png",
            "/assets/projects/rikoparts_early_mobile_catalog/product_detail.png"
        ],
        tags: ["Flutter", "Dart", "Mobile UI", "R&D"],
        liveUrl: "#",
        githubUrl: "https://github.com/rikosdi01/mobile_product_catalog",
        category: "Mobile Development", // Diubah dari Web agar lebih akurat
    },
];

export function ProjectsSection() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    // Mencegah scroll pada body saat modal terbuka
    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [selectedProject]);

    const visibleProjects = isExpanded ? projects : projects.slice(0, 5);

    return (
        <section id="projects" className="py-16 lg:py-24">
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-8 lg:hidden">
                Projects
            </h3>

            <div className="space-y-16">
                {visibleProjects.map((project, index) => (
                    <div
                        key={index}
                        onClick={() => setSelectedProject(project)}
                        className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100! lg:group-hover/list:opacity-50"
                    >
                        {/* Preview Image */}
                        <div className="sm:col-span-2">
                            <div className="relative aspect-video rounded-lg overflow-hidden border border-border bg-card">
                                <img
                                    src={project.image || "/placeholder.svg"}
                                    alt={project.title}
                                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="sm:col-span-6">
                            <h4 className="font-medium text-foreground leading-snug">
                                {/* Header sekarang membuka modal */}
                                <button
                                    onClick={() => setSelectedProject(project)}
                                    className="group/link inline-flex items-center gap-1 hover:text-primary transition-colors text-left cursor-pointer"
                                >
                                    {project.title}
                                    <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                                </button>
                            </h4>

                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                {project.description}
                            </p>

                            {/* Tampilkan reason singkat di bawah deskripsi */}
                            {project.reason && (
                                <p className="mt-2 text-xs text-yellow-600 dark:text-yellow-400 flex items-center gap-1">
                                    <AlertTriangle className="w-3 h-3" />
                                    {project.reason}
                                </p>
                            )}

                            <div className="mt-4">
                                <span className="text-[10px] font-bold px-2 py-1 bg-muted rounded text-muted-foreground uppercase tracking-widest border border-border/50">
                                    {project.category}
                                </span>
                            </div>

                            <ul className="mt-4 flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <li
                                        key={tag}
                                        className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium text-primary"
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="group inline-flex items-center gap-2 text-foreground font-medium hover:text-primary transition-colors"
                >
                    {isExpanded ? "Hide Archive" : "View Full Project Archive"}
                    <ExternalLink className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : 'group-hover:translate-x-1'}`} />
                </button>
            </div>

            {/* --- MODAL KOMPONEN --- */}
            {selectedProject && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-background/40 transition-all duration-300"
                    onClick={() => setSelectedProject(null)}
                >
                    <div
                        className="custom-scrollbar relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-xl shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedProject(null)}
                            className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors z-10"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Modal Image */}
                        <div className="aspect-video w-full overflow-hidden border-b border-border">
                            <img
                                src={selectedProject.image}
                                alt={selectedProject.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Modal Content */}
                        <div className="p-6 sm:p-8">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-[10px] font-bold px-2 py-1 bg-primary/10 text-primary rounded uppercase tracking-widest border border-primary/20">
                                    {selectedProject.category}
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold text-foreground mb-4">
                                {selectedProject.title}
                            </h2>

                            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                {selectedProject.description}
                            </p>

                            {/* Tech Stack */}
                            <div className="mb-8">
                                <h5 className="text-xs uppercase tracking-widest font-semibold text-foreground mb-3 flex items-center gap-2">
                                    <Layers className="w-3 h-3" /> Tech Stack
                                </h5>
                                <div className="flex flex-wrap gap-2">
                                    {selectedProject.tags.map((tag) => (
                                        <span key={tag} className="px-3 py-1 bg-muted text-muted-foreground text-[11px] font-medium rounded-full border border-border/50">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* --- BAGIAN PREVIEW GALLERY --- */}
                            {selectedProject.screenshots && (
                                <div className="mb-8">
                                    <h5 className="text-xs uppercase tracking-widest font-semibold text-foreground mb-4 flex items-center gap-2">
                                        <Globe className="w-3 h-3" /> System Preview
                                    </h5>
                                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                                        {selectedProject.screenshots.map((screenshot, i) => (
                                            <a
                                                key={i}
                                                href={screenshot}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group/img relative aspect-9/16 sm:aspect-video rounded-lg overflow-hidden border border-border bg-muted cursor-zoom-in block"
                                            >
                                                <img
                                                    src={screenshot}
                                                    alt={`Preview ${i + 1}`}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                                                    onError={(e) => {
                                                        e.target.src = "/placeholder.svg"; // Fallback jika path salah
                                                    }}
                                                />
                                                {/* Overlay "View" yang sekarang berfungsi sebagai link */}
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                                                    <span className="text-[10px] font-bold px-3 py-1.5 bg-white text-black rounded-md shadow-xl transform translate-y-2 group-hover/img:translate-y-0 transition-transform">
                                                        OPEN IMAGE
                                                    </span>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Action Links */}
                            <div className="flex flex-wrap gap-4 pt-6 border-t border-border">
                                {selectedProject.liveUrl !== "#" && (
                                    <a
                                        href={selectedProject.liveUrl}
                                        target="_blank"
                                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                                    >
                                        <Globe className="w-4 h-4" /> Live Demo
                                    </a>
                                )}
                                {selectedProject.githubUrl !== "#" && (
                                    <a
                                        href={selectedProject.githubUrl}
                                        target="_blank"
                                        className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-secondary/80 transition-colors border border-border"
                                    >
                                        <Github className="w-4 h-4" /> Source Code
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}