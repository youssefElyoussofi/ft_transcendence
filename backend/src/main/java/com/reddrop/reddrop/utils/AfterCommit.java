package com.reddrop.reddrop.utils;

import lombok.extern.slf4j.Slf4j;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

@Slf4j
public class AfterCommit {
    private AfterCommit() {}

    public static void run(String what, Runnable action) {
        if (TransactionSynchronizationManager.isSynchronizationActive()) {
            TransactionSynchronizationManager.registerSynchronization(
                    new TransactionSynchronization() {
                        @Override
                        public void afterCommit() {
                            execute(what, action);
                        }
                    }
            );
        }
        else
            execute(what, action);
    }

    private static void execute(String what, Runnable action) {
        try {
            action.run();
        } catch (Exception e) {
            log.error("Could not {} after commit", what, e);
        }
    }
}
