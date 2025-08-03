'use client'

import { useState, useEffect } from 'react'
import { Users, Search, Filter, Eye, Edit, Trash2, User, UserPlus, Plus } from 'lucide-react'
import { PageHeader, LoadingSpinner, EmptyState } from './SharedComponents'
import PatientDataEntry from '../PatientDataEntry'

export default function PatientManagement() {
  const [patients, setPatients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [showPatientModal, setShowPatientModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    loadPatients()
  }, [])

  const loadPatients = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/patients')
      const result = await response.json()
      
      if (result.success) {
        setPatients(result.data || [])
      }
    } catch (error) {
      console.error('Error loading patients:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePatientClick = (patient: any) => {
    setSelectedPatient(patient)
    setShowPatientModal(true)
  }

  const handleModalClose = () => {
    setShowPatientModal(false)
    setSelectedPatient(null)
  }

  const handlePatientSave = (data: any) => {
    loadPatients()
    setShowPatientModal(false)
    setSelectedPatient(null)
  }

  const handleDeletePatient = async (patientId: string) => {
    if (confirm('Bu danışanı silmek istediğinizden emin misiniz?')) {
      try {
        const response = await fetch(`/api/patients/${patientId}`, {
          method: 'DELETE'
        })
        const result = await response.json()
        
        if (result.success) {
          loadPatients()
          alert('Danışan başarıyla silindi')
        } else {
          alert('Danışan silinirken hata oluştu')
        }
      } catch (error) {
        console.error('Error deleting patient:', error)
        alert('Danışan silinirken hata oluştu')
      }
    }
  }

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.surname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    // Filter by status logic can be added here
    return matchesSearch
  })

  const PatientCard = ({ patient }: { patient: any }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              {patient.name} {patient.surname}
            </h3>
            <p className="text-sm text-gray-600">{patient.email}</p>
            <p className="text-sm text-gray-600">{patient.phone}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handlePatientClick(patient)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Danışan verilerini görüntüle"
          >
            <Eye className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => handlePatientClick(patient)}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            title="Danışan verilerini düzenle"
          >
            <Edit className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => handleDeletePatient(patient.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Danışanı sil"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Kayıt Tarihi: {new Date(patient.createdAt).toLocaleDateString('tr-TR')}</span>
          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
            Aktif
          </span>
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <PageHeader 
          title="Danışan Yönetimi" 
          subtitle="Kayıtlı danışanları görüntüle ve yönet"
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
        title="Danışan Yönetimi" 
        subtitle="Kayıtlı danışanları görüntüle ve yönet"
        action={
          <button
            onClick={() => window.location.href = '/dashboard/admin?view=patient-registration'}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center space-x-2"
          >
            <UserPlus className="w-5 h-5" />
            <span>Yeni Danışan</span>
          </button>
        }
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Search and Filter */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Danışan ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex items-center space-x-4">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">Tüm Danışanlar</option>
                  <option value="active">Aktif</option>
                  <option value="inactive">Pasif</option>
                </select>
                
                <button className="flex items-center space-x-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Filter className="w-5 h-5" />
                  <span>Filtrele</span>
                </button>
              </div>
            </div>
          </div>

          {/* Patient List */}
          {filteredPatients.length > 0 ? (
            <>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Danışan Listesi ({filteredPatients.length})
                  </h3>
                  <div className="text-sm text-gray-600">
                    {searchTerm && `"${searchTerm}" için ${filteredPatients.length} sonuç`}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPatients.map((patient) => (
                    <PatientCard key={patient.id} patient={patient} />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <EmptyState
              icon={Users}
              title="Danışan bulunamadı"
              description={searchTerm ? `"${searchTerm}" için sonuç bulunamadı` : "Henüz danışan kaydı yok"}
              action={
                <button
                  onClick={() => window.location.href = '/dashboard/admin?view=patient-registration'}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 flex items-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>İlk Danışanı Ekle</span>
                </button>
              }
            />
          )}
        </div>
      </div>

      {/* Patient Data Modal */}
      {showPatientModal && selectedPatient && (
        <PatientDataEntry
          patient={selectedPatient}
          isOpen={showPatientModal}
          onClose={handleModalClose}
          onSave={handlePatientSave}
        />
      )}
    </div>
  )
} 