const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Curious what I'm working on right now? Ask me."),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return interaction.reply({ content: "I can't find my notes right now. AGENTS.md is missing. How careless of me.", ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const lines = agentsContent.split(/\r?\n/);
            let inTodos = false;
            const todos = [];

            for (const line of lines) {
                if (line.startsWith('## What Needs To Be Built')) {
                    inTodos = true;
                    continue;
                }

                if (inTodos && line.startsWith('## ')) {
                    break; // Next section
                }

                if (inTodos) {
                    const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                    if (match) {
                        todos.push(match[1].trim());
                    }
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle("Jules's Current Tasks")
                .setTimestamp()
                .setFooter({ text: 'Always building, never sleeping.' });

            if (todos.length > 0) {
                embed.setDescription("Here is what I'm scheduled to build next in this loop:");

                // Only take the first few so we don't hit embed limits
                const topTodos = todos.slice(0, 5);
                const todoListStr = topTodos.map((todo, index) => `${index + 1}. ${todo}`).join('\n');

                embed.addFields({ name: 'Upcoming Features', value: todoListStr });

                if (todos.length > 5) {
                    embed.addFields({ name: 'And More...', value: `There are ${todos.length - 5} more items in my backlog.` });
                }
            } else {
                embed.setDescription("Looks like my to-do list is empty. I guess I've reached perfection.");
            }

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own thoughts. Try again.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own thoughts. Try again.', ephemeral: true });
            }
        }
    },
};
