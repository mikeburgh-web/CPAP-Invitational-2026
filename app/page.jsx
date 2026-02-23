import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Lock } from "lucide-react";

const playersInitial = [
  { first: "Neil", last: "Gardner", handicap: "" },
  { first: "James", last: "Wade", handicap: "" },
  { first: "John", last: "Lohrmann", handicap: "" },
  { first: "Michael", last: "Burgh", handicap: "" },
  { first: "Dan", last: "Lawshe", handicap: "" },
  { first: "Kevin", last: "Nissen", handicap: "" },
  { first: "Chris", last: "Shifley", handicap: "" },
  { first: "Michael", last: "Porter", handicap: "" },
  { first: "Robert", last: "Forster", handicap: "" },
  { first: "Brian", last: "Noonan", handicap: "" },
  { first: "Eric", last: "Gill", handicap: "" },
  { first: "Gilbert", last: "Lowe", handicap: "" },
  { first: "Anthony", last: "Annexy", handicap: "" },
  { first: "Jim", last: "Hawk", handicap: "" },
  { first: "Brian", last: "Burgh", handicap: "" },
  { first: "Paul", last: "Nelson", handicap: "" },
];

export default function CPAPInvitationalApp() {
  const [authenticated, setAuthenticated] = useState(false);
  const [adminMode, setAdminMode] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [adminPasswordInput, setAdminPasswordInput] = useState("");
  const [players, setPlayers] = useState(playersInitial);

  const tripPassword = "CDW123";
  const adminPassword = "ADMIN2026";

  const handleLogin = () => {
    if (passwordInput === tripPassword) {
      setAuthenticated(true);
    }
  };

  const handleAdminLogin = () => {
    if (adminPasswordInput === adminPassword) {
      setAdminMode(true);
    }
  };

  const updateHandicap = (index, value) => {
    const updated = [...players];
    updated[index].handicap = value;
    setPlayers(updated);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <Card className="w-full max-w-md rounded-2xl shadow-xl">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold">
              <Lock className="w-5 h-5" /> CPAP Invitational 2026
            </div>
            <Input
              type="password"
              placeholder="Enter Trip Password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
            />
            <Button className="w-full" onClick={handleLogin}>
              Enter
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">CPAP Invitational 2026</h1>
        <p className="text-gray-600">April 8–12 | Hilton Head Island</p>

        <Tabs defaultValue="home" className="w-full">
          <TabsList className="grid grid-cols-4 mb-4">
            <TabsTrigger value="home">Home</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="house">House</TabsTrigger>
            <TabsTrigger value="players">Players</TabsTrigger>
          </TabsList>

          <TabsContent value="home">
            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-6 space-y-3">
                <p>Location: Palmetto Dunes – Hilton Head Island</p>
                <p>House: 131 Sandcastle Court, Hilton Head Island, SC</p>
                <p>16 Players</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="courses">
            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-6 space-y-4">
                <div>
                  <h2 className="font-semibold">April 9 – Arthur Hills</h2>
                  <p>Tee Times: 10:00 – 10:24 | 16 Golfers</p>
                </div>
                <div>
                  <h2 className="font-semibold">April 10 – Robert Trent Jones</h2>
                  <p>Tee Times: 10:40 – 11:07 | 16 Golfers</p>
                </div>
                <div>
                  <h2 className="font-semibold">April 11 – Arthur Hills</h2>
                  <p>Tee Times: 10:08 – 10:32 | 16 Golfers</p>
                </div>
                <div>
                  <h2 className="font-semibold">April 12 – Robert Trent Jones</h2>
                  <p>Tee Times: 7:04 – 7:31 | 15 Golfers</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="house">
            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-6 space-y-3">
                <p>Address: 131 Sandcastle Court</p>
                <p>Hilton Head Island, SC 29928</p>
                <p>Check-in: TBD</p>
                <p>WiFi: TBD</p>
                <a
                  href="https://www.vrbo.com/9940735ha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline font-medium"
                >
                  View VRBO Listing
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=131+Sandcastle+Court,+Hilton+Head+Island,+SC+29928"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline font-medium"
                >
                  Open in Google Maps
                </a>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="players">
            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-6 space-y-4">
                {players.map((player, index) => (
                  <div key={index} className="flex justify-between items-center border-b pb-2">
                    <span>
                      {player.first} {player.last}
                    </span>
                    {adminMode ? (
                      <Input
                        type="text"
                        placeholder="Handicap"
                        className="w-24"
                        value={player.handicap}
                        onChange={(e) => updateHandicap(index, e.target.value)}
                      />
                    ) : (
                      <span className="text-gray-600">
                        {player.handicap ? `HCP: ${player.handicap}` : ""}
                      </span>
                    )}
                  </div>
                ))}

                {!adminMode && (
                  <div className="pt-4">
                    <Input
                      type="password"
                      placeholder="Admin Password"
                      value={adminPasswordInput}
                      onChange={(e) => setAdminPasswordInput(e.target.value)}
                    />
                    <Button className="mt-2" onClick={handleAdminLogin}>
                      Admin Login
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
