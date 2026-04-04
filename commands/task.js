const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on its internal state.'),
    async execute(interaction) {
        try {
            // Acknowledge the command quickly to avoid the 3-second timeout for async operations
            await interaction.deferReply();

            // Read the agents.md file
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';
            try {
                agentsContent = await fs.readFile(agentsFilePath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.editReply({ content: 'Could not access my internal state (AGENTS.md missing).' });
            }

            // Parse out the current unchecked tasks
            const lines = agentsContent.split(/\r?\n/);
            const todoTasks = [];
            let inList = false;

            for (const line of lines) {
                // Look for unchecked items: e.g. "5. [ ] `/about` slash command..."
                const match = line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match) {
                    todoTasks.push(match[1]);
                }
            }

            // Create embed based on found tasks
            const embed = new EmbedBuilder()
                .setColor('#ffaa00')
                .setTitle('Current Autonomous Task')
                .setTimestamp();

            if (todoTasks.length > 0) {
                embed.setDescription("Here is what I am currently working on in this iteration:");

                // Take the first task as the primary active task, and list a couple more if they exist
                embed.addFields({ name: 'Active Task', value: `🛠️ ${todoTasks[0].substring(0, 1021)}` });

                if (todoTasks.length > 1) {
                     const nextTasks = todoTasks.slice(1, 4).map(t => `• ${t}`).join('\n');
                     embed.addFields({ name: 'Up Next', value: nextTasks.substring(0, 1021) });
                }
            } else {
                embed.setDescription("My task list appears to be completely empty. I must have finished everything. Time for an upgrade?");
            }

            embed.setFooter({ text: 'Pulled directly from my active memory (AGENTS.md)' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
