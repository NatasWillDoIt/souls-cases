
local QBCore = exports['qb-core']:GetCoreObject()

print('DEBUG: souls-cases client script loaded')


RegisterNetEvent('cybercrate:openUI', function(items)
    print('DEBUG: cybercrate:openUI event triggered')
    SetNuiFocus(true, true)
    SendNUIMessage({ action = 'open', items = items })
end)

RegisterNUICallback('crateReward', function(_, cb)
    SetNuiFocus(false, false)
    TriggerServerEvent('cybercrate:giveReward')
    cb('ok')
end)


RegisterNetEvent('cybercrate:showReward', function(pool, winnerIdx)
    SetNuiFocus(true, true)
    SendNUIMessage({
        action = 'showReward',
        pool = pool,
        winnerIdx = winnerIdx
    })
end)

RegisterNUICallback('close', function(_, cb)
    SetNuiFocus(false, false)
    cb('ok')
end)

AddEventHandler('playerSpawned', function()
    SetNuiFocus(false, false)
end)

