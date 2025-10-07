// Compiled by ClojureScript 1.11.132 {:optimizations :none}
goog.provide('reagent.debug');
goog.require('cljs.core');
reagent.debug.has_console = (typeof console !== 'undefined');
reagent.debug.tracking = false;
if((typeof reagent !== 'undefined') && (typeof reagent.debug !== 'undefined') && (typeof reagent.debug.warnings !== 'undefined')){
} else {
reagent.debug.warnings = cljs.core.atom.call(null,null);
}
if((typeof reagent !== 'undefined') && (typeof reagent.debug !== 'undefined') && (typeof reagent.debug.track_console !== 'undefined')){
} else {
reagent.debug.track_console = (function (){var o = ({});
(o.warn = (function() { 
var G__9871__delegate = function (args){
return cljs.core.swap_BANG_.call(null,reagent.debug.warnings,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"warn","warn",-436710552)], null),cljs.core.conj,cljs.core.apply.call(null,cljs.core.str,args));
};
var G__9871 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__9872__i = 0, G__9872__a = new Array(arguments.length -  0);
while (G__9872__i < G__9872__a.length) {G__9872__a[G__9872__i] = arguments[G__9872__i + 0]; ++G__9872__i;}
  args = new cljs.core.IndexedSeq(G__9872__a,0,null);
} 
return G__9871__delegate.call(this,args);};
G__9871.cljs$lang$maxFixedArity = 0;
G__9871.cljs$lang$applyTo = (function (arglist__9873){
var args = cljs.core.seq(arglist__9873);
return G__9871__delegate(args);
});
G__9871.cljs$core$IFn$_invoke$arity$variadic = G__9871__delegate;
return G__9871;
})()
);

(o.error = (function() { 
var G__9874__delegate = function (args){
return cljs.core.swap_BANG_.call(null,reagent.debug.warnings,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032)], null),cljs.core.conj,cljs.core.apply.call(null,cljs.core.str,args));
};
var G__9874 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__9875__i = 0, G__9875__a = new Array(arguments.length -  0);
while (G__9875__i < G__9875__a.length) {G__9875__a[G__9875__i] = arguments[G__9875__i + 0]; ++G__9875__i;}
  args = new cljs.core.IndexedSeq(G__9875__a,0,null);
} 
return G__9874__delegate.call(this,args);};
G__9874.cljs$lang$maxFixedArity = 0;
G__9874.cljs$lang$applyTo = (function (arglist__9876){
var args = cljs.core.seq(arglist__9876);
return G__9874__delegate(args);
});
G__9874.cljs$core$IFn$_invoke$arity$variadic = G__9874__delegate;
return G__9874;
})()
);

return o;
})();
}
reagent.debug.track_warnings = (function reagent$debug$track_warnings(f){
(reagent.debug.tracking = true);

cljs.core.reset_BANG_.call(null,reagent.debug.warnings,null);

f.call(null);

var warns = cljs.core.deref.call(null,reagent.debug.warnings);
cljs.core.reset_BANG_.call(null,reagent.debug.warnings,null);

(reagent.debug.tracking = false);

return warns;
});

//# sourceMappingURL=debug.js.map
