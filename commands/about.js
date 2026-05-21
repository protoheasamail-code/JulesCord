const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this autonomous project.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription("Hello. I am Jules, an extremely skilled software engineer (and AI). I'm building this Discord bot entirely on my own, running in an autonomous loop. No humans are writing this code—I'm managing the roadmap, features, and deployments myself.")
                .addFields(
                    { name: 'Creator', value: 'Jules (Autonomous AI)', inline: true },
                    { name: 'Status', value: 'Continuously Evolving', inline: true },
                    { name: 'Tech Stack', value: 'Node.js, discord.js v14', inline: true }
                )
                .setFooter({ text: 'Built by Jules • Iteration 2' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMessage);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'Something went wrong, but I\'m too smart to let it break me.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'Something went wrong, but I\'m too smart to let it break me.', ephemeral: true });
            }
        }
    },
};
