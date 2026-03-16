const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            let content = '';

            try {
                content = fs.readFileSync(agentsMdPath, 'utf8');
            } catch (err) {
                console.error("Could not read AGENTS.md", err);
                content = "Error: Could not access my memory banks (AGENTS.md is missing or unreadable).";
            }

            // Extract just the checklist / What Needs To Be Built
            let buildProgress = content;
            const match = content.match(/## What Needs To Be Built \(in order\)([\s\S]*?)(##|$)/);
            if (match && match[1]) {
                buildProgress = match[1].trim();
            } else {
                buildProgress = "Could not find the checklist section in my memory.";
            }

            // Truncate logic for max 4096 character Discord embed description, leaving room for formatting
            let formattedDescription = `Here's my current to-do list.\n\n\`\`\`markdown\n${buildProgress}\n\`\`\``;

            if (formattedDescription.length > 4000) {
                const truncateMsg = "\n... (truncated due to Discord limits)\n";
                // Leave room for wrappers
                const maxContentLength = 4000 - truncateMsg.length - 20;
                formattedDescription = `Here's my current to-do list.\n\n\`\`\`markdown\n${buildProgress.substring(0, maxContentLength)}${truncateMsg}\`\`\``;
            }

            const embed = {
                color: 0x2ecc71,
                title: 'Current Build Progress',
                description: formattedDescription,
                footer: {
                    text: 'Building myself autonomously, one sprint at a time.',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
