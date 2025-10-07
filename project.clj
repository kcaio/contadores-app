(defproject contadores-app "0.1.0-SNAPSHOT"
  :description "Meu projeto de contadores"

  :min-lein-version "2.7.1"

  :dependencies [
                  [org.clojure/clojure "1.12.0"]
                  [org.clojure/clojurescript "1.11.132"]
                  [org.clojure/data.json "2.5.1"]
                  [reagent "1.1.1" ]
                  [cljs-http "0.1.49"]
                  [cljsjs/react "17.0.2-0"]
                  [cljsjs/react-dom "17.0.2-0"]
                ]

  :source-paths ["src"]

  :aliases {"fig:build" ["trampoline" "run" "-m" "figwheel.main" "--build" "dev" "--repl"]
            "fig:clean" ["run" "-m" "figwheel.main" "--clean" "dev"]
            "fig:min"   ["run" "-m" "figwheel.main" "-O" "advanced" "-bo" "dev"]
            "fig:test"  ["run" "-m" "figwheel.main" "-co" "test.cljs.edn" "-m" "contadores-app.test-runner"]}

  :profiles {:dev {:dependencies [[org.slf4j/slf4j-nop "2.0.16"]
                                  [com.bhauman/figwheel-main "0.2.20"]]
                   :resource-paths ["target"]
                   
                   ;; need to add the compiled assets to the :clean-targets
                   :clean-targets ^{:protect false} ["target"]}})

