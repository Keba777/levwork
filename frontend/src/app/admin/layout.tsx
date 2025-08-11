export default async function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-32">
      <main>{children}</main>
    </div>
  );
}
