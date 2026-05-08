// Velo API Reference: https://www.wix.com/velo/reference/api-overview/introduction
import wixData from 'wix-data';

$w.onReady(function () {
    // 1. Logic for switching steps
    $w('#btnNew').onClick(() => {
        $w('#bookingSteps').changeState("State2");
        loadServices();
    });

    $w('#btnReturning').onClick(() => {
        // Direct to login or previous records
    });
});

/**
 * Automatically populates your services so you don't have to 
 * design cards manually for every service you offer.
 */
async function loadServices() {
    const results = await wixData.query("Bookings/Services").find();
    
    $w("#serviceRepeater").data = results.items;
    $w("#serviceRepeater").onItemReady(($item, itemData) => {
        $item("#serviceTitle").text = itemData.serviceName;
        $item("#servicePrice").text = `$${itemData.price}`;
        
        // Match the Emergent button style via code
        $item("#bookBtn").style.backgroundColor = "#e07a5f";
        $item("#bookBtn").style.borderRadius = "50px";
        
        $item("#bookBtn").onClick(() => {
            // Logic to move to State 3 (Calendar)
            $w('#bookingSteps').changeState("State3");
        });
    });
}