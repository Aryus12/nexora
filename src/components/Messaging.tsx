"use client";
import { useState, useMemo } from "react";
import { MessageSquare, Send, Search, Phone, MapPin, Package, Check, CheckCheck, MoreVertical, X } from "lucide-react";
import { Message, Conversation, MessageType as MsgType } from "@/lib/data";

interface MessagingProps {
  conversations: Conversation[];
  messages: Message[];
  currentUserId: string;
  currentUserRole: string;
  currentUserName: string;
  onSendMessage: (message: {
    conversationId: string;
    receiverId: string;
    content: string;
    type: MsgType;
    orderId?: string;
    location?: { lat: number; lng: number; address: string };
  }) => void;
  onMarkAsRead: (conversationId: string) => void;
  orders?: any[];
}

export default function Messaging({
  conversations,
  messages,
  currentUserId,
  currentUserRole,
  currentUserName,
  onSendMessage,
  onMarkAsRead,
  orders = [],
}: MessagingProps) {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messageText, setMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationAddress, setLocationAddress] = useState("");

  const filteredConversations = useMemo(() => {
    return conversations.filter((conv) => {
      const otherParticipant = conv.participants.find((p) => p.id !== currentUserId);
      if (!otherParticipant) return false;
      if (searchQuery && !otherParticipant.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [conversations, currentUserId, searchQuery]);

  const conversationMessages = useMemo(() => {
    if (!selectedConversation) return [];
    return messages
      .filter((m) => m.conversationId === selectedConversation.id)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }, [messages, selectedConversation]);

  const otherParticipant = selectedConversation
    ? selectedConversation.participants.find((p) => p.id !== currentUserId)
    : null;

  const handleSendMessage = (type: MsgType = "text", additionalData?: any) => {
    if (!selectedConversation || !otherParticipant) return;
    if (!messageText.trim() && type === "text") return;

    onSendMessage({
      conversationId: selectedConversation.id,
      receiverId: otherParticipant.id,
      content: messageText.trim(),
      type,
      orderId: additionalData?.orderId,
      location: additionalData?.location,
    });

    setMessageText("");
    setShowQuickActions(false);
  };

  const handleQuickAction = (action: string) => {
    if (!selectedConversation || !otherParticipant) return;

    switch (action) {
      case "order_request":
        if (orders.length > 0) {
          setMessageText(`Je souhaite commander le produit : ${orders[0].items?.[0]?.productName || "produit"}`);
        } else {
          setMessageText("Je souhaite passer une commande.");
        }
        break;
      case "order_confirmation":
        setMessageText("Votre commande a été confirmée. Nous traitons votre demande auprès du fournisseur.");
        break;
      case "supplier_notification":
        setMessageText("Nouvelle commande à traiter. Veuillez préparer les produits suivants.");
        break;
      case "delivery_request":
        setMessageText("Le colis est prêt pour la livraison. Pouvez-vous l'accepter ?");
        break;
      case "location_request":
        setShowLocationModal(true);
        setMessageText("Veuillez me donner votre localisation pour la livraison.");
        break;
      case "delivery_arrived":
        setMessageText("Je suis arrivé à votre adresse. Le colis est prêt pour la récupération.");
        break;
      case "delivery_complete":
        setMessageText("Livraison terminée avec succès. Merci pour votre confiance !");
        break;
    }
    setShowQuickActions(false);
  };

  const handleSendLocation = () => {
    if (!locationAddress.trim()) {
      alert("Veuillez entrer une adresse.");
      return;
    }

    const location = {
      lat: 6.4934 + Math.random() * 0.01,
      lng: 2.6173 + Math.random() * 0.01,
      address: locationAddress,
    };

    handleSendMessage("location_request", { location });
    setShowLocationModal(false);
    setLocationAddress("");
  };

  const getMessageTypeLabel = (type: MsgType) => {
    const labels: Record<MsgType, string> = {
      text: "",
      order_request: "Demande de commande",
      order_confirmation: "Confirmation de commande",
      delivery_request: "Demande de livraison",
      location_request: "Partage de localisation",
      delivery_confirmation: "Confirmation de livraison",
      system: "Système",
    };
    return labels[type];
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "À l'instant";
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    if (diffHours < 24) return `Il y a ${diffHours} h`;
    if (diffDays < 7) return `Il y a ${diffDays} j`;
    return date.toLocaleDateString("fr-FR");
  };

  const handleSelectConversation = (conv: Conversation) => {
    setSelectedConversation(conv);
    if (conv.unreadCount > 0) {
      onMarkAsRead(conv.id);
    }
  };

  const quickActions = useMemo(() => {
    if (!currentUserRole) return [];

    const actions: { label: string; icon: any; action: string; roles: string[] }[] = [
      { label: "Demander une commande", icon: Package, action: "order_request", roles: ["client"] },
      { label: "Confirmer commande", icon: Check, action: "order_confirmation", roles: ["vendeur"] },
      { label: "Notifier fournisseur", icon: Package, action: "supplier_notification", roles: ["vendeur"] },
      { label: "Demander livraison", icon: Package, action: "delivery_request", roles: ["vendeur"] },
      { label: "Demander localisation", icon: MapPin, action: "location_request", roles: ["livreur"] },
      { label: "Livraison arrivée", icon: Package, action: "delivery_arrived", roles: ["livreur"] },
      { label: "Livraison terminée", icon: CheckCheck, action: "delivery_complete", roles: ["livreur"] },
    ];

    return actions.filter((a) => a.roles.includes(currentUserRole));
  }, [currentUserRole]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "350px 1fr", gap: "16px", height: "calc(100vh - 200px)" }}>
      {/* Conversations List */}
      <div className="panel" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div className="panel-head">
          <h3>Messages</h3>
          <span className="muted" style={{ fontSize: "11px" }}>{filteredConversations.length} conversation(s)</span>
        </div>
        <div className="panel-body" style={{ flex: 1, overflowY: "auto", padding: 0 }}>
          <div style={{ padding: "12px", borderBottom: "1px solid #e7ebf1" }}>
            <div style={{ position: "relative" }}>
              <Search
                size={14}
                style={{
                  position: "absolute",
                  left: 10,
                  top: 10,
                  color: "#94a3b8",
                }}
              />
              <input
                className="input"
                style={{ paddingLeft: 31, fontSize: "12px" }}
                placeholder="Rechercher une conversation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          {filteredConversations.length === 0 ? (
            <div style={{ padding: "20px", textAlign: "center", color: "#64748b" }}>
              Aucune conversation
            </div>
          ) : (
            filteredConversations.map((conv) => {
              const other = conv.participants.find((p) => p.id !== currentUserId);
              if (!other) return null;

              return (
                <div
                  key={conv.id}
                  onClick={() => handleSelectConversation(conv)}
                  style={{
                    padding: "12px",
                    borderBottom: "1px solid #f1f5f9",
                    cursor: "pointer",
                    background: selectedConversation?.id === conv.id ? "#f0fdf4" : "white",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (selectedConversation?.id !== conv.id) {
                      e.currentTarget.style.background = "#f8fafc";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedConversation?.id !== conv.id) {
                      e.currentTarget.style.background = "white";
                    }
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                        <strong style={{ fontSize: "13px" }}>{other.name}</strong>
                        <span style={{ fontSize: "10px", color: "#64748b", background: "#f1f5f9", padding: "2px 6px", borderRadius: "4px" }}>
                          {other.role}
                        </span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>
                        {conv.orderId && <span style={{ color: "#2563eb" }}>Commande: {conv.orderId}</span>}
                      </div>
                      <div style={{ fontSize: "11px", color: "#94a3b8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {conv.lastMessage?.content || "Aucun message"}
                      </div>
                    </div>
                    <div style={{ textAlign: "right", marginLeft: "8px" }}>
                      {conv.unreadCount > 0 && (
                        <div style={{
                          background: "#2563eb",
                          color: "white",
                          borderRadius: "50%",
                          width: "20px",
                          height: "20px",
                          display: "grid",
                          placeItems: "center",
                          fontSize: "11px",
                          fontWeight: "bold",
                          marginBottom: "4px",
                        }}>
                          {conv.unreadCount}
                        </div>
                      )}
                      <div style={{ fontSize: "10px", color: "#94a3b8" }}>
                        {formatTime(conv.updatedAt)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="panel" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        {selectedConversation ? (
          <>
            <div className="panel-head" style={{ borderBottom: "1px solid #e7ebf1" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h3>{otherParticipant?.name}</h3>
                  <span className="muted" style={{ fontSize: "11px" }}>
                    {otherParticipant?.role} {selectedConversation.orderId && `• Commande: ${selectedConversation.orderId}`}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button className="btn btn-outline btn-sm">
                    <Phone size={14} />
                  </button>
                </div>
              </div>
            </div>

            <div className="panel-body" style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {conversationMessages.length === 0 ? (
                <div style={{ textAlign: "center", color: "#64748b", marginTop: "40px" }}>
                  <MessageSquare size={32} style={{ display: "block", margin: "0 auto 12px", color: "#94a3b8" }} />
                  <div>Aucun message. Commencez la conversation !</div>
                </div>
              ) : (
                conversationMessages.map((msg) => {
                  const isOwn = msg.senderId === currentUserId;
                  return (
                    <div
                      key={msg.id}
                      style={{
                        display: "flex",
                        justifyContent: isOwn ? "flex-end" : "flex-start",
                        maxWidth: "70%",
                      }}
                    >
                      <div
                        style={{
                          background: isOwn ? "#2563eb" : "#f1f5f9",
                          color: isOwn ? "white" : "#101d35",
                          padding: "12px",
                          borderRadius: "12px",
                          borderTopLeftRadius: isOwn ? "12px" : "2px",
                          borderTopRightRadius: isOwn ? "2px" : "12px",
                        }}
                      >
                        {msg.type !== "text" && (
                          <div style={{ fontSize: "10px", marginBottom: "4px", opacity: 0.8 }}>
                            {getMessageTypeLabel(msg.type)}
                          </div>
                        )}
                        <div style={{ fontSize: "13px", marginBottom: "4px" }}>{msg.content}</div>
                        {msg.location && (
                          <div style={{ fontSize: "11px", marginBottom: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
                            <MapPin size={12} />
                            {msg.location.address}
                          </div>
                        )}
                        <div style={{ fontSize: "10px", opacity: 0.7, display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                          <span>{formatTime(msg.createdAt)}</span>
                          {isOwn && (
                            <span style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                              {msg.status === "read" ? <CheckCheck size={12} /> : msg.status === "delivered" ? <Check size={12} /> : null}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div style={{ padding: "12px", borderTop: "1px solid #e7ebf1" }}>
              {showQuickActions && quickActions.length > 0 && (
                <div style={{ marginBottom: "12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={action.action}
                        className="btn btn-outline btn-sm"
                        onClick={() => handleQuickAction(action.action)}
                        style={{ fontSize: "11px" }}
                      >
                        <Icon size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                        {action.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  className="btn btn-outline"
                  onClick={() => setShowQuickActions(!showQuickActions)}
                  title="Actions rapides"
                >
                  <MoreVertical size={16} />
                </button>
                <input
                  className="input"
                  style={{ flex: 1 }}
                  placeholder="Écrivez votre message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <button
                  className="btn btn-primary"
                  onClick={() => handleSendMessage()}
                  disabled={!messageText.trim()}
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="panel-body" style={{ flex: 1, display: "grid", placeItems: "center", color: "#64748b" }}>
            <div style={{ textAlign: "center" }}>
              <MessageSquare size={48} style={{ display: "block", margin: "0 auto 12px", color: "#94a3b8" }} />
              <div style={{ fontSize: "14px" }}>Sélectionnez une conversation pour commencer</div>
            </div>
          </div>
        )}
      </div>

      {/* Location Modal */}
      {showLocationModal && (
        <div className="modal-backdrop" onClick={() => setShowLocationModal(false)}>
          <div className="modal" style={{ maxWidth: "400px" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3>Partager votre localisation</h3>
              <button onClick={() => setShowLocationModal(false)} style={{ border: 0, background: "none" }}>
                <X size={18} />
              </button>
            </div>
            <div className="field" style={{ marginBottom: "12px" }}>
              <label style={{ fontSize: "11px", marginBottom: "6px", display: "block" }}>Adresse</label>
              <input
                className="input"
                placeholder="Ex: Quartier Cadjèhoun, Cotonou"
                value={locationAddress}
                onChange={(e) => setLocationAddress(e.target.value)}
              />
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowLocationModal(false)}>
                Annuler
              </button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleSendLocation}>
                <MapPin size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                Partager
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
