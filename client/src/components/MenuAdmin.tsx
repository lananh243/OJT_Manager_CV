
import { Users, FileText, Building2, Briefcase, Award } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const menuItems = [
  { label: 'Người dùng', icon: Users, href: '/admin/user' },
  { label: 'CV', icon: FileText, href: '/admin/cv-manager' },
  { label: 'CV Language', icon: FileText, href: '/admin/cvLanguage' },
  { label: 'Doanh nghiệp', icon: Building2, href: '/admin/company-manager' },
  { label: 'Công việc', icon: Briefcase, href: '/admin/jobs' },
  { label: 'Chứng chỉ', icon: Award, href: '/admin/certificates' },
]

export default function MenuAdmin() {
  const location = useLocation()

  return (
    <aside className="w-64 h-screen bg-gradient-to-b from-red-700 to-red-500 p-4 flex flex-col shadow-lg">
      <div className="bg-white p-4 rounded-lg mb-6 flex justify-center shadow-md">
        <img
          src="../src/assets/images/Logo.png"
          alt="Logo"
          className="w-full h-auto"
        />
      </div>
      <nav className="flex-1">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`flex items-center p-3 rounded-lg font-semibold transition-colors duration-200 ease-in-out ${
                  location.pathname === item.href ? 'bg-white text-red-600' : 'text-white hover:bg-red-500'
                }`}
              >
                <item.icon className={`w-5 h-5 mr-3 transition-colors duration-200 ease-in-out ${location.pathname === item.href ? 'text-red-600' : 'text-white'}`} />
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
