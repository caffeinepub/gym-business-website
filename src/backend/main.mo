import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Set "mo:core/Set";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";

persistent actor {
  type Category = {
    name : Text;
    createdAt : Int;
  };

  type Product = {
    name : Text;
    category : Text;
    price : Nat;
    createdAt : Int;
  };

  module Product {
    public func new(name : Text, category : Text, price : Nat) : Product {
      {
        name;
        category;
        price;
        createdAt = Time.now();
      };
    };

    public func compare(product1 : Product, product2 : Product) : Order.Order {
      switch (Text.compare(product1.category, product2.category)) {
        case (#equal) { Text.compare(product1.name, product2.name) };
        case (order) { order };
      };
    };
  };

  module Category {
    public func new(name : Text) : Category {
      {
        name;
        createdAt = Time.now();
      };
    };
  };

  let persistentValues = Map.singleton("isPersistent", "true");

  var categories : [Category] = [];
  var products : [Product] = [];

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  include MixinStorage();

  public shared ({ caller }) func createCategory(name : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add new category");
    };
    categories := categories.concat([Category.new(name)]);
  };

  public query ({ caller }) func getAllCategories() : async [Category] {
    categories;
  };

  public query ({ caller }) func getPersistentValue(key : Text) : async ?Text {
    persistentValues.get(key);
  };

  public shared ({ caller }) func updatePersistentValue(key : Text, value : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update persistent value");
    };
    persistentValues.add(key, value);
  };

  public shared ({ caller }) func addProduct(name : Text, category : Text, price : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    products := products.concat([Product.new(name, category, price)]);
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.sort();
  };

  public query ({ caller }) func getProductsByCategory(categoryName : Text) : async [Product] {
    products.filter(func(p) { p.category == categoryName });
  };

  public query ({ caller }) func getProductsByCategorySorted(categoryName : Text) : async [Product] {
    products.filter(func(p) { p.category == categoryName }).sort();
  };
};
