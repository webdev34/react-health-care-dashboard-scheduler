import { FaUser } from 'react-icons/fa'

const handleImageFallback = (event) => {
  event.currentTarget.onerror = null
  event.currentTarget.src = '/user-placeholder.svg'
}

const hasRealPhoto = (profilePicture) => Boolean(profilePicture && profilePicture !== '/user-placeholder.svg')

export function PatientAvatar({ profilePicture, name, className, iconClassName, iconSize }) {
  if (hasRealPhoto(profilePicture)) {
    return (
      <img
        src={profilePicture}
        alt={name}
        className={className}
        onError={handleImageFallback}
      />
    )
  }

  return (
    <div
      className={`flex items-center justify-center rounded-full bg-[#e8f1f4] text-[#0a6e88] ${className}`}
      aria-label={`${name} avatar icon`}
    >
      <FaUser size={iconSize} className={iconClassName} />
    </div>
  )
}
