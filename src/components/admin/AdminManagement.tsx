'use client'

import { useState, useEffect } from 'react'
import { Shield, UserPlus, User, Edit, Trash2, Search, Filter, Plus, Eye, Lock, CheckCircle, AlertCircle } from 'lucide-react'
import { PageHeader, LoadingSpinner, EmptyState, StatsCard } from './SharedComponents'

export default function AdminManagement() {
  const [admins, setAdmins] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedAdmin, setSelectedAdmin] = useState<any>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')

  const [newAdmin, setNewAdmin] = useState({
    name: '',
    surname: '',
    email: '',
    phone: '',
    role: 'admin',
    permissions: [] as string[]
  })

  useEffect(() => {
    loadAdmins()
  }, [])

  const loadAdmins = async () => {
    try {
      setLoading(true)
      // Mock data for now
      const mockAdmins = [
        {
          id: '1',
          name: 'Elçin',
          surname: 'Çalış',
          email: 'elcin@diyetisyen.com',
          phone: '0555 123 4567',
          role: 'super_admin',
          status: 'active',
          lastLogin: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          permissions: ['all']
        }
      ]
      setAdmins(mockAdmins)
    } catch (error) {
      console.error('Error loading admins:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveAdmin = async () => {
    try {
      if (!newAdmin.name || !newAdmin.surname || !newAdmin.email) {
        alert('Lütfen tüm zorunlu alanları doldurun')
        return
      }

      // API call will be implemented later
      alert('Yönetici başarıyla eklendi!')
      setShowAddForm(false)
      setNewAdmin({
        name: '', surname: '', email: '', phone: '', role: 'admin', permissions: []
      })
      loadAdmins()
    } catch (error) {
      console.error('Error saving admin:', error)
      alert('Yönetici kayıt sırasında hata oluştu')
    }
  }

  const handleDeleteAdmin = async (adminId: string) => {
    if (confirm('Bu yöneticiyi silmek istediğinizden emin misiniz?')) {
      try {
        // API call will be implemented later
        alert('Yönetici başarıyla silindi')
        loadAdmins()
      } catch (error) {
        console.error('Error deleting admin:', error)
        alert('Yönetici silinirken hata oluştu')
      }
    }
  }

  const filteredAdmins = admins.filter(admin => {
    const matchesSearch = admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         admin.surname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         admin.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesRole = filterRole === 'all' || admin.role === filterRole
    
    return matchesSearch && matchesRole
  })

  const AdminCard = ({ admin }: { admin: any }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              {admin.name} {admin.surname}
            </h3>
            <p className="text-sm text-gray-600">{admin.email}</p>
            <p className="text-sm text-gray-600">{admin.phone}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            admin.role === 'super_admin' 
              ? 'bg-red-100 text-red-800' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {admin.role === 'super_admin' ? 'Süper Admin' : 'Yönetici'}
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${
            admin.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
          }`}></div>
          <span className="text-sm text-gray-600">
            {admin.status === 'active' ? 'Aktif' : 'Pasif'}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setSelectedAdmin(admin)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Yönetici detayları"
          >
            <Eye className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setSelectedAdmin(admin)}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            title="Düzenle"
          >
            <Edit className="w-4 h-4" />
          </button>
          
          {admin.role !== 'super_admin' && (
            <button
              onClick={() => handleDeleteAdmin(admin.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Sil"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-sm text-gray-600">
          Son Giriş: {new Date(admin.lastLogin).toLocaleDateString('tr-TR')}
        </div>
      </div>
    </div>
  )

  const AddAdminForm = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Yeni Yönetici Ekle</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ad *</label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={newAdmin.name}
            onChange={(e) => setNewAdmin(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Yönetici adı"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Soyad *</label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={newAdmin.surname}
            onChange={(e) => setNewAdmin(prev => ({ ...prev, surname: e.target.value }))}
            placeholder="Yönetici soyadı"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">E-posta *</label>
          <input
            type="email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={newAdmin.email}
            onChange={(e) => setNewAdmin(prev => ({ ...prev, email: e.target.value }))}
            placeholder="admin@example.com"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
          <input
            type="tel"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={newAdmin.phone}
            onChange={(e) => setNewAdmin(prev => ({ ...prev, phone: e.target.value }))}
            placeholder="0555 123 4567"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Rol</label>
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={newAdmin.role}
            onChange={(e) => setNewAdmin(prev => ({ ...prev, role: e.target.value }))}
          >
            <option value="admin">Yönetici</option>
            <option value="super_admin">Süper Admin</option>
          </select>
        </div>
      </div>
      
      <div className="mt-6 flex justify-end space-x-4">
        <button
          onClick={() => setShowAddForm(false)}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          İptal
        </button>
        <button
          onClick={handleSaveAdmin}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Kaydet
        </button>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <PageHeader 
          title="Yönetici Yönetimi" 
          subtitle="Sistem yöneticilerini yönet"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LoadingSpinner />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Yönetici Yönetimi" 
        subtitle="Sistem yöneticilerini yönet"
        action={
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center space-x-2"
          >
            <UserPlus className="w-5 h-5" />
            <span>Yeni Yönetici</span>
          </button>
        }
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatsCard
              title="Toplam Yönetici"
              value={admins.length}
              icon={Shield}
              iconColor="text-purple-600"
              iconBg="bg-purple-100"
            />
            
            <StatsCard
              title="Aktif Yönetici"
              value={admins.filter(a => a.status === 'active').length}
              icon={CheckCircle}
              iconColor="text-green-600"
              iconBg="bg-green-100"
            />
            
            <StatsCard
              title="Süper Admin"
              value={admins.filter(a => a.role === 'super_admin').length}
              icon={AlertCircle}
              iconColor="text-red-600"
              iconBg="bg-red-100"
            />
          </div>

          {/* Add Admin Form */}
          {showAddForm && <AddAdminForm />}

          {/* Search and Filter */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Yönetici ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex items-center space-x-4">
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">Tüm Roller</option>
                  <option value="admin">Yönetici</option>
                  <option value="super_admin">Süper Admin</option>
                </select>
              </div>
            </div>
          </div>

          {/* Admin List */}
          {filteredAdmins.length > 0 ? (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Yönetici Listesi ({filteredAdmins.length})
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredAdmins.map((admin) => (
                  <AdminCard key={admin.id} admin={admin} />
                ))}
              </div>
            </div>
          ) : (
            <EmptyState
              icon={Shield}
              title="Yönetici bulunamadı"
              description={searchTerm ? `"${searchTerm}" için sonuç bulunamadı` : "Henüz yönetici kaydı yok"}
              action={
                <button
                  onClick={() => setShowAddForm(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 flex items-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>İlk Yöneticiyi Ekle</span>
                </button>
              }
            />
          )}
        </div>
      </div>
    </div>
  )
} 