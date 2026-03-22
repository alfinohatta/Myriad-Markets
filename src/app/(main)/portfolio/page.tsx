import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { userPortfolio } from "@/lib/placeholder-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight, MoreHorizontal } from "lucide-react";

export default function PortfolioPage() {
  const userImage = PlaceHolderImages.find((p) => p.id === "portfolio-user-hyperrealistic");
  const { totalValue, totalPnl, pnlPercentage } = userPortfolio;
  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <span className="text-muted-foreground">$</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${totalValue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Total value of all your positions.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Profit & Loss
              </CardTitle>
              <span className={cn("text-sm", totalPnl >= 0 ? "text-green-500" : "text-red-500")}>
                {totalPnl >= 0 ? "▲" : "▼"}
              </span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${totalPnl.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Total P/L across all trades.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">P/L %</CardTitle>
               <span className={cn("text-sm", pnlPercentage >= 0 ? "text-green-500" : "text-red-500")}>
                {pnlPercentage >= 0 ? <ArrowUpRight className="h-4 w-4"/> : <ArrowDownRight className="h-4 w-4"/>}
              </span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {pnlPercentage.toFixed(2)}%
              </div>
              <p className="text-xs text-muted-foreground">
                Portfolio performance percentage.
              </p>
            </CardContent>
          </Card>
          <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Positions
              </CardTitle>
              <span className="text-muted-foreground">#</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userPortfolio.openPositions.length}</div>
              <p className="text-xs text-muted-foreground">
                Number of currently open positions.
              </p>
            </CardContent>
          </Card>
        </div>
        <Tabs defaultValue="positions">
          <TabsList>
            <TabsTrigger value="positions">Open Positions</TabsTrigger>
            <TabsTrigger value="history">Trade History</TabsTrigger>
          </TabsList>
          <TabsContent value="positions">
            <Card>
              <CardHeader>
                <CardTitle>Open Positions</CardTitle>
                <CardDescription>
                  A list of your currently active predictions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event</TableHead>
                      <TableHead className="text-center">Outcome</TableHead>
                      <TableHead className="text-right">Shares</TableHead>
                      <TableHead className="text-right">Entry Price</TableHead>
                      <TableHead className="text-right">Current Price</TableHead>
                      <TableHead className="text-right">Value</TableHead>
                      <TableHead className="text-right">P/L</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userPortfolio.openPositions.map((pos) => (
                      <TableRow key={pos.id}>
                        <TableCell className="font-medium">{pos.event}</TableCell>
                        <TableCell className="text-center">
                          <Badge variant={pos.outcome === "Yes" ? "default" : "secondary"} className={pos.outcome === "Yes" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                            {pos.outcome}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">{pos.shares}</TableCell>
                        <TableCell className="text-right">${pos.entryPrice.toFixed(2)}</TableCell>
                        <TableCell className="text-right">${pos.currentPrice.toFixed(2)}</TableCell>
                        <TableCell className="text-right">${pos.value.toFixed(2)}</TableCell>
                        <TableCell className={cn("text-right font-medium", pos.pnl >= 0 ? 'text-green-600' : 'text-red-600')}>
                          ${pos.pnl.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="history">
             <Card>
              <CardHeader>
                <CardTitle>Trade History</CardTitle>
                <CardDescription>
                  A log of all your past trades.
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Outcome</TableHead>
                      <TableHead className="text-right">Shares</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-right">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userPortfolio.tradeHistory.map((trade) => (
                      <TableRow key={trade.id}>
                        <TableCell className="font-medium">{trade.event}</TableCell>
                        <TableCell>
                           <Badge variant={trade.type === 'Buy' ? 'outline' : 'destructive'}>{trade.type}</Badge>
                        </TableCell>
                        <TableCell>{trade.outcome}</TableCell>
                        <TableCell className="text-right">{trade.shares}</TableCell>
                        <TableCell className="text-right">${trade.price.toFixed(2)}</TableCell>
                        <TableCell className="text-right">{trade.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
