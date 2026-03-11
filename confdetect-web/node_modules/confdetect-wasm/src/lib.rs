use wasm_bindgen::prelude::*;

use confdetect_core::{FieldContext, RuleSet, SecretType};

#[wasm_bindgen]
pub struct ConfDetect {
    ruleset: RuleSet,
}

#[wasm_bindgen]
impl ConfDetect {
    #[wasm_bindgen(constructor)]
    pub fn new(json_rules: &str) -> Result<ConfDetect, JsValue> {
        // optional panic hook for debugging
        #[cfg(feature = "console_error_panic_hook")]
        console_error_panic_hook::set_once();

        let rs = if json_rules.trim().is_empty() {
            RuleSet::default_rules()
        } else {
            RuleSet::from_json_str(json_rules)
                .map_err(|e| JsValue::from_str(&e.to_string()))?
        };
        Ok(ConfDetect { ruleset: rs })
    }

    pub fn is_confidential(&self, input: &str, field_name: Option<String>) -> bool {
        let context = field_name.map(|fnm| FieldContext {
            field_name: Some(&fnm),
            additional: std::collections::HashMap::new(),
        });
        self.ruleset.is_confidential(input, context.as_ref())
    }

    pub fn detect_type(&self, input: &str, field_name: Option<String>) -> Option<String> {
        let context = field_name.map(|fnm| FieldContext {
            field_name: Some(&fnm),
            additional: std::collections::HashMap::new(),
        });
        self.ruleset
            .detect_type(input, context.as_ref())
            .map(|st| format!("{:?}", st))
    }

    /// Return identifier of the matching rule, if any.  Useful for debugging
    /// or in JavaScript layers that want to display which rule triggered.
    pub fn detect_rule(&self, input: &str, field_name: Option<String>) -> Option<String> {
        let context = field_name.map(|fnm| FieldContext {
            field_name: Some(&fnm),
            additional: std::collections::HashMap::new(),
        });
        self.ruleset
            .detect_rule(input, context.as_ref())
            .map(|r| r.id.clone())
    }
}
