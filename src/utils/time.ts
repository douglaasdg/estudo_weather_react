export function getLocalTime(timezone: string): string {
    if (!timezone) {
        return ''
    }

    try {
        return new Date().toLocaleTimeString('pt-BR', {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        })
    } catch (error) {
        console.error('Error getting local time:', error)
        return '--:--:--'
    }
}