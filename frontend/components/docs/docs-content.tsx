"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, ExternalLink, CheckCircle } from "lucide-react"

export function DocsContent() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const CodeBlock = ({ code, language, id }: { code: string; language: string; id: string }) => (
    <div className="relative">
      <div className="flex items-center justify-between bg-slate-900/70 px-4 py-2 rounded-t-lg border border-slate-700/50">
        <Badge className="bg-teal-500/20 text-teal-300 border-teal-400/30 text-xs">{language}</Badge>
        <Button
          onClick={() => copyToClipboard(code, id)}
          variant="ghost"
          size="sm"
          className="h-6 px-2 text-gray-400 hover:text-teal-300"
        >
          {copiedCode === id ? <CheckCircle className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
        </Button>
      </div>
      <pre className="bg-slate-900/50 p-4 rounded-b-lg border border-t-0 border-slate-700/50 overflow-x-auto">
        <code className="text-sm font-mono text-gray-300">{code}</code>
      </pre>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Introduction Section */}
      <section>
        <h2 className="text-3xl font-bold text-teal-300 mb-4">Introduction to Somnia SDK</h2>
        <p className="text-gray-300 mb-6 leading-relaxed">
          The Somnia SDK provides developers with powerful tools to build high-performance decentralized applications on
          the Somnia blockchain. With 400k+ TPS and sub-second finality, Somnia enables real-time blockchain
          applications that were previously impossible.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-slate-800/30 border-slate-700/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-teal-300 text-lg">High Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm">400k+ TPS with sub-second finality for real-time applications</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/30 border-slate-700/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-blue-300 text-lg">EVM Compatible</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm">Full Ethereum compatibility with existing tools and libraries</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/30 border-slate-700/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-purple-300 text-lg">Developer Friendly</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm">Comprehensive SDK with debugging and profiling tools</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Installation Section */}
      <section>
        <h2 className="text-2xl font-bold text-teal-300 mb-4">Installation</h2>
        <p className="text-gray-300 mb-4">Install the Somnia SDK using your preferred package manager:</p>

        <Tabs defaultValue="npm" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
            <TabsTrigger value="npm">npm</TabsTrigger>
            <TabsTrigger value="yarn">yarn</TabsTrigger>
            <TabsTrigger value="pnpm">pnpm</TabsTrigger>
          </TabsList>
          <TabsContent value="npm">
            <CodeBlock code="npm install @somnia/sdk ethers" language="bash" id="npm-install" />
          </TabsContent>
          <TabsContent value="yarn">
            <CodeBlock code="yarn add @somnia/sdk ethers" language="bash" id="yarn-install" />
          </TabsContent>
          <TabsContent value="pnpm">
            <CodeBlock code="pnpm add @somnia/sdk ethers" language="bash" id="pnpm-install" />
          </TabsContent>
        </Tabs>
      </section>

      {/* Quick Start Section */}
      <section>
        <h2 className="text-2xl font-bold text-teal-300 mb-4">Quick Start</h2>
        <p className="text-gray-300 mb-4">Get started with Somnia in just a few lines of code:</p>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-blue-300 mb-3">1. Initialize the Provider</h3>
            <CodeBlock
              code={`import { SomniaProvider } from '@somnia/sdk';
import { ethers } from 'ethers';

// Connect to Somnia testnet
const provider = new SomniaProvider({
  network: 'testnet',
  rpcUrl: 'https://testnet-rpc.somnia.network',
  chainId: 50001
});

// Create a wallet instance
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);`}
              language="typescript"
              id="provider-init"
            />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-blue-300 mb-3">2. Deploy a Smart Contract</h3>
            <CodeBlock
              code={`import { ContractFactory } from '@somnia/sdk';

const contractFactory = new ContractFactory(
  contractABI,
  contractBytecode,
  wallet
);

// Deploy with optimized gas settings for Somnia
const contract = await contractFactory.deploy({
  gasLimit: 1000000,
  gasPrice: ethers.utils.parseUnits('1', 'gwei')
});

await contract.deployed();
console.log('Contract deployed to:', contract.address);`}
              language="typescript"
              id="contract-deploy"
            />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-blue-300 mb-3">3. Interact with Contracts</h3>
            <CodeBlock
              code={`// Call a read-only function
const balance = await contract.balanceOf(wallet.address);
console.log('Balance:', ethers.utils.formatEther(balance));

// Send a transaction
const tx = await contract.transfer(
  '0x742d35Cc6634C0532925a3b8D0C9e3e0C0c0c0c0',
  ethers.utils.parseEther('10')
);

// Wait for confirmation (typically < 1 second on Somnia)
const receipt = await tx.wait();
console.log('Transaction confirmed:', receipt.transactionHash);`}
              language="typescript"
              id="contract-interact"
            />
          </div>
        </div>
      </section>

      {/* Advanced Features Section */}
      <section>
        <h2 className="text-2xl font-bold text-teal-300 mb-4">Advanced Features</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-purple-300 mb-3">Real-time Event Streaming</h3>
            <p className="text-gray-300 mb-3">
              Listen to blockchain events in real-time with Somnia's high-performance event streaming:
            </p>
            <CodeBlock
              code={`import { EventStream } from '@somnia/sdk';

const eventStream = new EventStream(provider);

// Subscribe to contract events
eventStream.subscribe({
  address: contract.address,
  topics: [contract.interface.getEventTopic('Transfer')],
  onEvent: (event) => {
    console.log('New transfer:', {
      from: event.args.from,
      to: event.args.to,
      amount: ethers.utils.formatEther(event.args.amount)
    });
  },
  onError: (error) => {
    console.error('Event stream error:', error);
  }
});`}
              language="typescript"
              id="event-streaming"
            />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-purple-300 mb-3">Batch Transactions</h3>
            <p className="text-gray-300 mb-3">
              Execute multiple transactions efficiently using Somnia's batch processing:
            </p>
            <CodeBlock
              code={`import { BatchProcessor } from '@somnia/sdk';

const batchProcessor = new BatchProcessor(wallet);

// Add multiple transactions to the batch
batchProcessor.addTransaction({
  to: contract.address,
  data: contract.interface.encodeFunctionData('mint', [
    wallet.address,
    ethers.utils.parseEther('100')
  ])
});

batchProcessor.addTransaction({
  to: contract.address,
  data: contract.interface.encodeFunctionData('approve', [
    spenderAddress,
    ethers.utils.parseEther('50')
  ])
});

// Execute all transactions in a single batch
const results = await batchProcessor.execute();
console.log('Batch executed:', results.map(r => r.transactionHash));`}
              language="typescript"
              id="batch-transactions"
            />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-purple-300 mb-3">Gas Optimization</h3>
            <p className="text-gray-300 mb-3">Optimize gas usage with Somnia's advanced gas estimation:</p>
            <CodeBlock
              code={`import { GasOptimizer } from '@somnia/sdk';

const gasOptimizer = new GasOptimizer(provider);

// Get optimized gas parameters
const gasParams = await gasOptimizer.estimateOptimal({
  to: contract.address,
  data: contract.interface.encodeFunctionData('complexFunction', [param1, param2]),
  priority: 'fast' // 'slow', 'standard', 'fast'
});

// Use optimized parameters
const tx = await contract.complexFunction(param1, param2, {
  gasLimit: gasParams.gasLimit,
  gasPrice: gasParams.gasPrice,
  maxFeePerGas: gasParams.maxFeePerGas,
  maxPriorityFeePerGas: gasParams.maxPriorityFeePerGas
});`}
              language="typescript"
              id="gas-optimization"
            />
          </div>
        </div>
      </section>

      {/* Best Practices Section */}
      <section>
        <h2 className="text-2xl font-bold text-teal-300 mb-4">Best Practices</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-slate-800/30 border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-green-300 flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" />
                <span>Do</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-gray-300 text-sm">✓ Use batch transactions for multiple operations</p>
              <p className="text-gray-300 text-sm">✓ Implement proper error handling</p>
              <p className="text-gray-300 text-sm">✓ Monitor gas usage and optimize regularly</p>
              <p className="text-gray-300 text-sm">✓ Use event streaming for real-time updates</p>
              <p className="text-gray-300 text-sm">✓ Test thoroughly on testnet first</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/30 border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-red-300 flex items-center space-x-2">
                <ExternalLink className="h-5 w-5" />
                <span>Don't</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-gray-300 text-sm">✗ Hardcode private keys in your code</p>
              <p className="text-gray-300 text-sm">✗ Ignore transaction failures</p>
              <p className="text-gray-300 text-sm">✗ Use excessive gas limits</p>
              <p className="text-gray-300 text-sm">✗ Skip input validation</p>
              <p className="text-gray-300 text-sm">✗ Deploy without proper testing</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Resources Section */}
      <section>
        <h2 className="text-2xl font-bold text-teal-300 mb-4">Additional Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            variant="outline"
            className="justify-start h-auto p-4 border-teal-400/30 text-teal-300 bg-transparent hover:bg-teal-500/10"
          >
            <div className="text-left">
              <div className="font-semibold">GitHub Repository</div>
              <div className="text-sm text-gray-400">View source code and examples</div>
            </div>
          </Button>
          <Button
            variant="outline"
            className="justify-start h-auto p-4 border-blue-400/30 text-blue-300 bg-transparent hover:bg-blue-500/10"
          >
            <div className="text-left">
              <div className="font-semibold">Discord Community</div>
              <div className="text-sm text-gray-400">Get help from other developers</div>
            </div>
          </Button>
          <Button
            variant="outline"
            className="justify-start h-auto p-4 border-purple-400/30 text-purple-300 bg-transparent hover:bg-purple-500/10"
          >
            <div className="text-left">
              <div className="font-semibold">API Reference</div>
              <div className="text-sm text-gray-400">Complete API documentation</div>
            </div>
          </Button>
          <Button
            variant="outline"
            className="justify-start h-auto p-4 border-orange-400/30 text-orange-300 bg-transparent hover:bg-orange-500/10"
          >
            <div className="text-left">
              <div className="font-semibold">Tutorial Videos</div>
              <div className="text-sm text-gray-400">Step-by-step video guides</div>
            </div>
          </Button>
        </div>
      </section>
    </div>
  )
}
