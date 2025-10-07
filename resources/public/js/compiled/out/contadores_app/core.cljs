(ns contadores-app.core
  "Namespace principal da aplicação de contadores"
  (:require
    [reagent.core :as reagent]
    [reagent.dom :as rdom]
    [cljs-http.client :as http]
    [cljs.core.async :refer [<! go]]
  ))

;; ======================
;; ESTADO DA APLICAÇÃO
;; ======================

;; Átomos são estruturas que armazenam estado mutável
;; Quando um átomo muda, os componentes que dependem dele são automaticamente re-renderizados

(def contadores (reagent/atom {:a 0 :b 0}))
(def contador-ativo (reagent/atom :a))
(def carregando (reagent/atom false))

;; ==========================
;; COMUNICAÇÃO COM O BACKEND
;; ==========================

(def api-base "http://localhost:3000")

;; ----FUNÇÕES----

;; Função para buscar contadores do backend
(defn buscar-contadores! []
  (go
    (let [response (<! (http/get (str api-base "/contadores")))]
      (when (= 200 (:status response))
        (doseq [contador (:contadores (:body response))]
          (let [nome (keyword (:nome contador))
                valor (:valor contador)
                ativo (:ativo contador)]
            (swap! contadores assoc nome valor)
            (when ativo
              (reset! contador-ativo nome))))))))

;; Função para incrementar contador no backend
(defn incrementar-contador-ativo! []
  (reset! carregando true)
  (go
    (let [response (<! (http/post (str api-base "/incrementar")
                                  {:json-params {:contador (name @contador-ativo)}}))]
      (when (= 200 (:status response))
        (buscar-contadores!)) ;; Atualiza estado local
      (reset! carregando false))))

;; Função para resetar contador no backend
(defn resetar-contador-ativo! []
  (reset! carregando true)
  (go
    (let [response (<! (http/post (str api-base "/resetar")
                                  {:json-params {:contador (name @contador-ativo)}}))]
      (when (= 200 (:status response))
        (buscar-contadores!)) ;; Atualiza estado local
      (reset! carregando false))))

;; Função para alternar contador ativo no backend
(defn alternar-contador []
  (let [novo-contador (if (= @contador-ativo :a) :b :a)]
    (go
      (let [response (<! (http/post (str api-base "/alternar-ativo")
                                    {:json-params {:contador (name novo-contador)}}))]
        (when (= 200 (:status response))
          (reset! contador-ativo novo-contador)
          (buscar-contadores!))))))

;; ======================
;; COMPONENTES DA INTERFACE
;; ======================

(defn seletor-contador []
  [:div.seletor-contador
   [:h3 "Contador Ativo:"]
   [:div.switch-container
    [:span.contador-label
     {:class (when (= @contador-ativo :a) "ativo")}
     "Contador A"]

    [:button.switch-toggle
     {:on-click alternar-contador
      :disabled @carregando
      :title (if (= @contador-ativo :a)
               "Mudar para Contador B"
               "Mudar para Contador A")}
     [:div.switch-indicator
      {:class (if (= @contador-ativo :a) "pos-a" "pos-b")}]]

    [:span.contador-label
     {:class (when (= @contador-ativo :b) "ativo")}
     "Contador B"]]])

(defn componente-contador [titulo valor-chave]
  [:div.counter-wrapper
   [:h2 titulo]
   [:div.counter-value (get @contadores valor-chave 0)]])

;; ======================
;; COMPONENTE PRINCIPAL
;; ======================

(defn contadores_app []
  [:div.container
    [:h1 "Sistema de Contadores com Backend"]

    (when @carregando
     [:div.carregando "🔄 Processando..."]
    )

    [seletor-contador]

    [:div.botoes-acao
      [:button.btn-incrementar
        {:on-click incrementar-contador-ativo!
          :disabled @carregando
          :title (str "Incrementar " (name @contador-ativo))
        }
        "Incrementar"
      ]

      [:button.btn-resetar
        {:on-click resetar-contador-ativo!
          :disabled (or @carregando (zero? (get @contadores @contador-ativo 0)))
          :title (str "Zerar " (name @contador-ativo))
        }
        "Zerar Contador Ativo"
      ]
    ]

    [:div.contadores-display
      [componente-contador "Contador A" :a]
      [componente-contador "Contador B" :b]
    ]

    [:p.instrucoes
      "Todos os dados são persistidos no banco Datomic!"
    ]
  ]
)

;======================
;INICIALIZAÇÃO
;======================

; Função de entrada principal que é chamada quando a aplicação inicia
(defn ^:export init! []
  (rdom/render [contadores_app]
                            (.getElementById js/document "app")
  )
)