import { ExternalLink, Github, Globe, Layers, X } from "lucide-react";
import { useEffect, useState } from "react";

const projects = [
    {
        title: "Desk ERP - Web Ecosystem",
        description:
            "Arsitektur ulang sistem manajemen perusahaan dari desktop ke web. Mengintegrasikan modul Inventory, Sales, dan Job Costing dengan dashboard analitik real-time menggunakan Supabase sebagai tulang punggung database relasional.",
        image: "/assets/projects/desk_erp.png",
        tags: ["React", "Vite", "Supabase", "Zustand", "PostgreSQL"],
        liveUrl: "https://www.rikoparts.co.id/",
        githubUrl: "#",
        category: "Full-Stack Web",
    },
    {
        title: "ERP Desktop Migration (Legacy)",
        description:
            "Sistem ERP berbasis Electron yang menjadi pondasi awal manajemen operasional. Proyek ini merupakan titik awal sebelum akhirnya dimigrasikan ke arsitektur web modern untuk aksesibilitas yang lebih luas.",
        image: "/assets/projects/erp_desktop.png",
        tags: ["Electron", "JavaScript", "Desktop App", "Legacy System"],
        liveUrl: "#",
        githubUrl: "#",
        category: "Desktop Development",
    },
    {
        title: "Save Loan - Internal Finance System",
        description:
            "Platform simpan pinjam internal karyawan yang dibangun dari nol. Fokus pada keamanan data transaksi, otomatisasi kalkulasi bunga, dan antarmuka pengguna yang bersih untuk memudahkan operasional keuangan.",
        image: "/assets/projects/saving_loan.png",
        tags: ["React", "Supabase", "Tailwind CSS", "Financial Logic"],
        liveUrl: "https://oursaveloan.my.id/",
        githubUrl: "#",
        category: "Internal Tool",
    },
    {
        title: "RIKO Mobile Ecosystem",
        description:
            "Aplikasi katalog produk untuk tim lapangan. Mengelola migrasi backend dari Firebase ke Supabase untuk sinkronisasi gambar produk yang lebih cepat dan efisien di perangkat Android.",
        image: "/assets/projects/riko_mobile.png",
        tags: ["Flutter", "Dart", "Supabase", "State Management"],
        liveUrl: "https://play.google.com/store/apps/details?id=com.rikoparts.android",
        githubUrl: "#",
        category: "Mobile App",
    },
    {
        title: "RIKO Product Gallery Web",
        description:
            "Portal galeri produk performa tinggi yang dirancang untuk memberikan akses cepat bagi pelanggan dan sales terhadap ribuan SKU sparepart motor secara real-time.",
        image: "/assets/projects/riko_web.png",
        tags: ["React", "Firebase", "Cloud Storage", "UI/UX"],
        liveUrl: "https://www.rikoparts.co.id/",
        githubUrl: "#",
        category: "Web Application",
    },
{
        title: "Web Equality - Sistem Pemetaan Produk",
        description:
            "Sistem manajemen data internal untuk memetakan kesetaraan (equality) antar SKU produk secara efisien. Mengintegrasikan Algolia untuk pencarian produk instan dan Firebase sebagai solusi manajemen data real-time, memastikan akurasi informasi produk di seluruh divisi.",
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
            "Sistem manajemen pesanan logistik terintegrasi untuk operasional harian. Menghubungkan frontend React dengan backend Node.js/Express secara aman melalui Firebase Admin SDK. Mendukung fitur chat antar-divisi, notifikasi push FCM, dan manajemen status pesanan secara real-time.",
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
            "Kumpulan riset R&D yang mengintegrasikan pemrosesan citra digital dengan antarmuka desktop. Mencakup 4 utilitas utama: Batch AI Background Remover (rembg), Deteksi Objek (TensorFlow MobileNet V2), Manipulasi Morfologi, dan Binary Thresholding menggunakan OpenCV.",
        image: "/assets/projects/image_processing/convert.png", // Menggunakan UI Converter sebagai thumbnail utama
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
            "Sistem manajemen inventaris mandiri yang mengintegrasikan Computer Vision dengan database Cloud. Menggunakan engine ZXing untuk deteksi barcode 1D secara akurat dan Google Sheets API sebagai database real-time untuk otomatisasi sinkronisasi stok dan pencegahan duplikasi data.",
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
        description: "Sistem manajemen inventaris Full-Stack dengan integrasi Firebase Realtime Database. Mendukung sinkronisasi data instan untuk operasional gudang, termasuk pelacakan lokasi rak secara presisi dan alur kerja CRUD yang lengkap.",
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
        description: "Riset awal antarmuka manajemen stok barang untuk operasional gudang. Fokus pada desain formulir input yang bersih dan tabel monitoring stok yang responsif.",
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
        description: "Digitalisasi katalog suku cadang fisik menjadi sistem mobile. Menangani ribuan SKU dengan navigasi drawer dan modal interaktif menggunakan Flutter.",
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
                        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-xl shadow-2xl"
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