
local QBCore = exports['qb-core']:GetCoreObject()

-- Register the useable item

QBCore.Functions.CreateUseableItem('cyber_crate', function(source)
    print('DEBUG: Useable item triggered')
    local removeResult = exports['qb-inventory']:RemoveItem(source, 'cyber_crate', 1, false, false, 'cybercrate:used')
    print(('DEBUG: RemoveItem result: %s for cyber_crate from player %s (on use)'):format(tostring(removeResult), tostring(source)))
    local items = {}
    for name, item in pairs(QBCore.Shared.Items) do
        table.insert(items, {
            name = name,
            label = item.label or name,
            image = item.image or 'default.png'
        })
    end
    TriggerClientEvent('cybercrate:openUI', source, items)
end)

local function getItemPool()
    local items = {}
    for name, item in pairs(QBCore.Shared.Items) do
        local lower = name:lower()
        local weight = 200 -- default/common
        if lower:find('mk2') or lower:find('mk ii') then
            weight = 1 -- mk2/mk ii are ultra rare
        elseif lower:find('weapontint_') or lower:find('tint') then
            weight = 4 -- tints are super rare
        elseif lower:find('weapon_') then
            weight = 10 -- weapons are rare
        end
        for i = 1, weight do
            table.insert(items, {
                name = name,
                label = item.label or name,
                image = item.image or 'default.png'
            })
        end
    end
    return items
end

local function getRandomReward(pool)
    return pool[math.random(#pool)]
end




RegisterNetEvent('cybercrate:giveReward', function()
    local src = source
    local basePool = getItemPool()
    local pool = {}
    for i = 1, 6 do -- keep pool small for performance
        for _, item in ipairs(basePool) do
            table.insert(pool, item)
        end
    end
    for i = #pool, 2, -1 do
        local j = math.random(i)
        pool[i], pool[j] = pool[j], pool[i]
    end
    local visibleCount = 20
    local half = math.floor(visibleCount / 2)
    local rewardIdx = math.random(#pool)
    local rewardItem = pool[rewardIdx]
    local visiblePool = {}
    for i = 1, visibleCount do
        visiblePool[i] = pool[((rewardIdx - half - 1 + i - 1) % #pool) + 1]
    end
    local winnerIdxLua = half + 1 -- 1-based, center
    local winnerIdxJS = winnerIdxLua - 1 -- 0-based for JS
    print(('[CyberCrate][SERVER] Visible pool: %d, WinnerIdxLua: %d, WinnerIdxJS: %d, RewardName: %s'):format(#visiblePool, winnerIdxLua, winnerIdxJS, rewardItem.name))
    local addResult = exports['qb-inventory']:AddItem(src, rewardItem.name, 1, false, false, 'cybercrate:reward')
    print(('DEBUG: AddItem result: %s for item %s to player %s'):format(tostring(addResult), rewardItem.name, tostring(src)))
    TriggerClientEvent('cybercrate:showReward', src, visiblePool, winnerIdxJS)
end)
