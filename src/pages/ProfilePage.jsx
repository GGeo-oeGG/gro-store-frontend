import { useAuthStore } from '../stores/authStore'

function ProfilePage() {
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    window.location.href = '/'
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Профиль</h1>

      <div className="bg-white rounded-lg shadow-sm p-6 max-w-lg">
        <h2 className="text-lg font-semibold text-gray-900 mb-1">
          {user?.name || 'Пользователь'}
        </h2>
        <p className="text-sm text-gray-500">{user?.email}</p>

        <div className="mt-6 border-t border-gray-200 pt-6 space-y-3">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-2.5 rounded-md border border-red-200 text-red-600 font-medium hover:bg-red-50 transition-colors"
          >
            Выйти из аккаунта
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage