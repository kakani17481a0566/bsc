// mini_n8n_demo.js

/* 
  This is a simplified "Workflow Engine" to demonstrate how n8n works under the hood.
  It has:
  1. Nodes (Steps in the process)
  2. A Workflow (The manager)
  3. Execution passing data from one node to the next
*/

class WorkflowEngine {
    constructor() {
        this.nodes = [];
    }

    addNode(node) {
        this.nodes.push(node);
    }

    async run(startData = {}) {
        console.log("🚀 Starting Workflow...");
        let currentData = startData;

        for (const node of this.nodes) {
            console.log(`\n► Executing Node: [${node.name}]`);
            try {
                currentData = await node.execute(currentData);
                console.log(`  ✔ Output: ${JSON.stringify(currentData)}`);
            } catch (error) {
                console.error(`  ❌ Error in [${node.name}]:`, error);
                break; // Stop workflow on error
            }
        }
        console.log("\n✅ Workflow Completed!");
    }
}

// --- Defining Custom Nodes ---

class TriggerNode {
    constructor(name) { this.name = name; }
    async execute(input) {
        return { ...input, timestamp: new Date().toISOString(), source: "Custom Trigger" };
    }
}

class ActionNode {
    constructor(name, actionFunction) {
        this.name = name;
        this.actionFunction = actionFunction;
    }
    async execute(data) {
        return this.actionFunction(data);
    }
}

// --- usage: Building the "BSE" Workflow manually ---

const myEngine = new WorkflowEngine();

// 1. Trigger
myEngine.addNode(new TriggerNode("Schedule Trigger (Midnight)"));

// 2. Fetch Data (Simulated)
myEngine.addNode(new ActionNode("Fetch BSE Data", async (data) => {
    // Simulating an API call
    return { ...data, api_response: { stock: "TATASTEEL", dividend: "5.00" } };
}));

// 3. Format Reprot
myEngine.addNode(new ActionNode("Format Report", async (data) => {
    const stock = data.api_response.stock;
    const amt = data.api_response.dividend;
    return { report_text: `REPORT: ${stock} declared a dividend of Rs. ${amt}` };
}));

// 4. Upload (Simulated)
myEngine.addNode(new ActionNode("Upload to Drive", async (data) => {
    console.log("  (Uploading to Google Drive...)");
    return { success: true, file_id: "xyz-123", content: data.report_text };
}));

// Run it!
myEngine.run();
